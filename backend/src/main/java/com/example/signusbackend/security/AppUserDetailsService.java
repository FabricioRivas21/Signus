package com.example.signusbackend.security;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import com.example.signusbackend.entity.Empleado;
import com.example.signusbackend.entity.UsuarioCliente;
import com.example.signusbackend.entity.UsuarioEmpleado;
import com.example.signusbackend.repository.EmpleadoRepository;
import com.example.signusbackend.repository.UsuarioClienteRepository;
import com.example.signusbackend.repository.UsuarioEmpleadoRepository;

import jakarta.servlet.http.HttpServletRequest;

@Service
public class AppUserDetailsService implements UserDetailsService{

    private final UsuarioEmpleadoRepository usuarioEmpleadoRepo;
    private final EmpleadoRepository empleadoRepo;
    private final UsuarioClienteRepository usuarioClienteRepo;

    public AppUserDetailsService(UsuarioEmpleadoRepository usuarioEmpleadoRepo,
                                 UsuarioClienteRepository usuarioClienteRepo,
                                 EmpleadoRepository empleadoRepo) {
        this.usuarioEmpleadoRepo = usuarioEmpleadoRepo;
        this.usuarioClienteRepo = usuarioClienteRepo;
        this.empleadoRepo = empleadoRepo;
    }

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {

        HttpServletRequest req =
            ((ServletRequestAttributes) RequestContextHolder.getRequestAttributes())
                    .getRequest();

        boolean isAdminLogin = req.getRequestURI().contains("/login/admin");
        boolean isEmpleadoLogin = req.getRequestURI().contains("/login/empleado");


        if (isAdminLogin) {

            UsuarioEmpleado loginEmpleado =
                    usuarioEmpleadoRepo.findByEmail(email)
                            .orElseThrow(() -> new UsernameNotFoundException("Empleado no encontrado"));

            Empleado empleado =
                    empleadoRepo.findByUsuarioEmpleado_IdUsuario(loginEmpleado.getIdUsuario())
                            .orElseThrow(() -> new UsernameNotFoundException("Empleado sin datos extendidos"));

            return new AppUserDetails(
                    loginEmpleado.getEmail(),
                    loginEmpleado.getContrasena(),
                    empleado.getRol(),
                    loginEmpleado.getEstado().equalsIgnoreCase("ACTIVO")
            );
        }


        if (isEmpleadoLogin) {

            UsuarioEmpleado loginEmpleado =
                    usuarioEmpleadoRepo.findByEmail(email)
                            .orElseThrow(() -> new UsernameNotFoundException("Empleado no encontrado"));

            Empleado empleado =
                    empleadoRepo.findByUsuarioEmpleado_IdUsuario(loginEmpleado.getIdUsuario())
                            .orElseThrow(() -> new UsernameNotFoundException("Empleado sin datos extendidos"));

            if ("ADMIN".equalsIgnoreCase(empleado.getRol())) {
                throw new UsernameNotFoundException("El usuario no tiene permisos para este tipo de login");
            }

            return new AppUserDetails(
                    loginEmpleado.getEmail(),
                    loginEmpleado.getContrasena(),
                    empleado.getRol(),
                    loginEmpleado.getEstado().equalsIgnoreCase("ACTIVO")
            );
        }

        UsuarioCliente cliente =
                usuarioClienteRepo.findByEmail(email)
                        .orElseThrow(() -> new UsernameNotFoundException("Cliente no encontrado"));

        return new AppUserDetails(
                cliente.getEmail(),
                cliente.getContrasena(),
                "CLIENTE",
                cliente.getEstado().equalsIgnoreCase("ACTIVO")
        );
        
    }
    
}
