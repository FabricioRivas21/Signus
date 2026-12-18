package com.example.signusbackend.service.impl;

import java.time.LocalDateTime;

import org.springframework.stereotype.Service;

import com.example.signusbackend.entity.Cliente;
import com.example.signusbackend.entity.DetalleVenta;
import com.example.signusbackend.entity.Inventario;
import com.example.signusbackend.entity.MetodoPago;
import com.example.signusbackend.entity.MovimientoInventario;
import com.example.signusbackend.entity.Pedido;
import com.example.signusbackend.entity.Producto;
import com.example.signusbackend.entity.Venta;
import com.example.signusbackend.entity.dto.CompraOnlineRequestDTO;
import com.example.signusbackend.entity.dto.ProductoCompraDTO;
import com.example.signusbackend.service.ClienteService;
import com.example.signusbackend.service.DetalleVentaService;
import com.example.signusbackend.service.InventarioService;
import com.example.signusbackend.service.MetodoPagoService;
import com.example.signusbackend.service.MovimientoInventarioService;
import com.example.signusbackend.service.PedidoService;
import com.example.signusbackend.service.VentaService;

import jakarta.transaction.Transactional;


@Service
public class CompraServiceImpl {
    private final ClienteService clienteService;
    private final VentaService ventaService;
    private final DetalleVentaService detalleVentaService;
    private final PedidoService pedidoService;
    private final MovimientoInventarioService movimientoInventarioService;
    private final MetodoPagoService metodoPagoService;
    private final InventarioService inventarioService;

    public CompraServiceImpl(ClienteService clienteService,
            VentaService ventaService, DetalleVentaService detalleVentaService,
            PedidoService pedidoService, MovimientoInventarioService movimientoInventarioService,
            MetodoPagoService metodoPagoService, InventarioService inventarioService) {
        this.clienteService = clienteService;
        this.ventaService = ventaService;
        this.detalleVentaService = detalleVentaService;
        this.pedidoService = pedidoService;
        this.movimientoInventarioService = movimientoInventarioService;
        this.metodoPagoService = metodoPagoService;
        this.inventarioService = inventarioService;
    }

    @Transactional
    public Pedido procesarCompraOnline(CompraOnlineRequestDTO request) {
        Cliente cliente = clienteService.buscarClientePorId(request.getIdCliente());

        MetodoPago metodoPago = metodoPagoService.obtenerPorNombre(request.getMetodoPago());

        Venta venta = new Venta();
        venta.setCliente(cliente);
        venta.setMetodoPago(metodoPago);
        venta.setFecha(LocalDateTime.now());
        venta.setCanal("ONLINE");
        venta.setEstado("PAGADO");

        double total = 0;

        for (ProductoCompraDTO productoCompra : request.getProductos()) {
            Inventario inventario = inventarioService.obtenerPorIdProducto(productoCompra.getIdProducto());
            Producto producto = inventario.getProducto();

            if (inventario.getStockActual() < productoCompra.getCantidad()) {
                throw new RuntimeException("Stock insuficiente para el producto: " + producto.getNombre());
            }

            total += producto.getPrecio() * productoCompra.getCantidad();
        }

        venta.setTotal(total);

        venta = ventaService.registrarVenta(venta);

        for (ProductoCompraDTO productoCompra : request.getProductos()) {
            Inventario inventario = inventarioService.obtenerPorIdProducto(productoCompra.getIdProducto());
            Producto producto = inventario.getProducto();

            DetalleVenta detalle = new DetalleVenta();
            detalle.setVenta(venta);
            detalle.setProducto(producto);
            detalle.setCantidad(productoCompra.getCantidad());
            detalle.setPrecioUnitario(producto.getPrecio());
            detalleVentaService.agregarDetalle(detalle);

            int stockAnterior = inventario.getStockActual();
            inventario.setStockActual(stockAnterior - productoCompra.getCantidad());
            inventarioService.actualizarInventario(inventario.getIdInventario(), inventario);


            MovimientoInventario movimiento = new MovimientoInventario();
            movimiento.setProducto(producto);
            movimiento.setVenta(venta);
            movimiento.setTipoMovimiento("SALIDA");
            movimiento.setCantidad(productoCompra.getCantidad());
            movimiento.setStockAnterior(stockAnterior);
            movimiento.setStockNuevo(inventario.getStockActual());
            movimiento.setFechaMovimiento(LocalDateTime.now());
            movimientoInventarioService.crearMovimiento(movimiento);
        }

        Pedido pedido = pedidoService.crearPedidoDesdeVenta(
            venta,
            request.getDireccionEnvio(),
            request.getTipoEnvio()
        );

        return pedido;
    }
}
