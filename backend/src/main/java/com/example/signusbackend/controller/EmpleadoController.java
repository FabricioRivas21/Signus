package com.example.signusbackend.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.signusbackend.entity.Empleado;
import com.example.signusbackend.service.EmpleadoService;

import io.swagger.v3.oas.annotations.Operation;

@RestController
@RequestMapping("/api/empleados")
@CrossOrigin(origins = "*")
public class EmpleadoController {
    private final EmpleadoService empleadoService;

    public EmpleadoController(EmpleadoService empleadoService) {
        this.empleadoService = empleadoService;
    }

    @GetMapping
    @Operation(summary = "Listar todos los empleados", description = "Obtiene una lista de todos los empleados registrados en el sistema.")
    public ResponseEntity<List<Empleado>> listarEmpleados() {
        return ResponseEntity.ok(empleadoService.listarEmpleados());
    }

  
    @PostMapping
    @Operation(summary = "Registrar un nuevo empleado", description = "Registra un nuevo empleado en el sistema. No deberia usarse en el frontend.")
    public ResponseEntity<Empleado> registrarEmpleado(@RequestBody Empleado empleado) {

        if (empleado.getNombres() == null || empleado.getApellidos() == null) {
            return ResponseEntity.badRequest().build();
        }

        Empleado nuevo = empleadoService.registrarEmpleado(empleado);
        return ResponseEntity.status(HttpStatus.CREATED).body(nuevo);
    }

  
    @PutMapping("/{id}")
    @Operation(summary = "Actualizar un empleado existente", description = "Actualiza los detalles de un empleado específico utilizando su ID.")
    public ResponseEntity<Empleado> actualizarEmpleado(
            @PathVariable Integer id,
            @RequestBody Empleado empleadoActualizado) {

        Empleado actualizado = empleadoService.actualizarEmpleado(id, empleadoActualizado);
        return ResponseEntity.ok(actualizado);
    }

  
    @DeleteMapping("/{id}")
    @Operation(summary = "Eliminar un empleado", description = "Elimina un empleado específico del sistema utilizando su ID.")
    public ResponseEntity<Void> eliminarEmpleado(@PathVariable Integer id) {
        empleadoService.eliminarEmpleado(id);
        return ResponseEntity.noContent().build();
    }


    @GetMapping("/usuario/{idUsuario}")
    @Operation(summary = "Obtener un empleado por ID de usuario", description = "Obtiene los detalles de un empleado específico utilizando el ID de su usuario asociado.")
    public ResponseEntity<Empleado> obtenerPorUsuario(@PathVariable Integer idUsuario) {
        return empleadoService.obtenerPorUsuario(idUsuario)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/email/{email}")
    @Operation(summary = "Obtener un empleado por email de usuario", description = "Obtiene los detalles de un empleado específico utilizando el email de su usuario asociado.")
    public ResponseEntity<Empleado> obtenerPorEmail(@PathVariable String email) {
        return empleadoService.buscarPorUsuarioEmail(email)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

}
