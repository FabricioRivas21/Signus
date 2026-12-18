package com.example.signusbackend.security;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.authentication.builders.AuthenticationManagerBuilder;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import com.example.signusbackend.security.jwt.JwtAuthenticatorFilter;

@Configuration
@EnableMethodSecurity
public class SecurityConfig {
    final AppUserDetailsService userDetailsService;
    final JwtAuthenticatorFilter jwtAuthenticatorFilter;

    public SecurityConfig(AppUserDetailsService userDetailsService, JwtAuthenticatorFilter jwtAuthenticatorFilter) {
        this.userDetailsService = userDetailsService;
        this.jwtAuthenticatorFilter = jwtAuthenticatorFilter;
    }


    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
                .csrf(cs -> cs.disable())
                .cors(Customizer.withDefaults())
                .sessionManagement(sm -> sm.sessionCreationPolicy(SessionCreationPolicy.STATELESS))

                .authorizeHttpRequests(auth -> auth

                        


                        .requestMatchers(HttpMethod.GET,"/").permitAll()
                        .requestMatchers("/favicon.ico").permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/productos").permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/productos/{idProducto}").permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/categorias").permitAll()
                        .requestMatchers("/admin-login", "/admin-login.html", "/swagger-auth.js").permitAll()
                        .requestMatchers("/admin-register", "/admin-register.html").permitAll()

                        .requestMatchers("/api/auth/**").permitAll()

                        .requestMatchers(HttpMethod.GET, "/api/productos/**").permitAll()


                        .requestMatchers(HttpMethod.GET, "/api/ventas")
                            .hasAnyRole("PEDIDOS", "VENTAS", "ADMIN") 
                        .requestMatchers(HttpMethod.GET, "/api/ventas/{idVenta}")
                            .hasAnyRole("PEDIDOS", "VENTAS", "ADMIN") 
                        .requestMatchers(HttpMethod.PUT, "/api/ventas/{idVenta}")
                            .hasAnyRole("VENTAS", "ADMIN") 
                        .requestMatchers(HttpMethod.DELETE, "/api/ventas/{idVenta}")
                            .hasAnyRole("VENTAS", "ADMIN") 
                        .requestMatchers(HttpMethod.GET, "/api/ventas/{idVenta}/detalles")
                            .hasAnyRole("PEDIDOS", "VENTAS", "ADMIN") 
                        .requestMatchers(HttpMethod.POST, "/api/ventas/{idVenta}/detalles")
                            .hasAnyRole("VENTAS", "ADMIN") 
                        .requestMatchers(HttpMethod.POST, "/api/ventas/registrar")
                            .hasAnyRole("VENTAS", "ADMIN") 
                        .requestMatchers(HttpMethod.DELETE, "/api/ventas/{idVenta}/detalles/{idDetalle}")
                            .hasAnyRole("VENTAS", "ADMIN") 


                        .requestMatchers(HttpMethod.GET, "/api/pedidos")
                            .hasAnyRole("PEDIDOS", "ADMIN") 
                        .requestMatchers(HttpMethod.GET, "/api/pedidos/{idPedido}")
                            .hasAnyRole("CLIENTE", "PEDIDOS", "ADMIN") 
                        .requestMatchers(HttpMethod.PUT, "/api/pedidos/{idPedido}")
                            .hasAnyRole("PEDIDOS", "ADMIN") 
                        .requestMatchers(HttpMethod.DELETE, "/api/pedidos/{idPedido}")
                            .hasAnyRole("PEDIDOS", "ADMIN") 
                        .requestMatchers(HttpMethod.POST, "/api/pedidos/crear-desde-venta")
                            .hasAnyRole("PEDIDOS", "ADMIN") 
                        .requestMatchers(HttpMethod.PATCH, "/api/pedidos/{idPedido}/estado")
                            .hasAnyRole("PEDIDOS", "ADMIN") 
                        .requestMatchers(HttpMethod.GET, "/api/pedidos/estado/{estado}")
                            .hasAnyRole("PEDIDOS", "ADMIN") 
                        .requestMatchers(HttpMethod.GET, "/api/pedidos/cliente/email/{email}")
                            .hasAnyRole("CLIENTE", "PEDIDOS", "ADMIN") 
                        .requestMatchers(HttpMethod.GET, "/api/pedidos/{idPedido}/venta/detalles")
                            .hasAnyRole("CLIENTE", "PEDIDOS", "ADMIN") 

                        .requestMatchers(HttpMethod.GET, "/api/operaciones-inventario/{id}")
                            .hasAnyRole("ALMACEN", "ADMIN") 
                        .requestMatchers(HttpMethod.PUT, "/api/operaciones-inventario/{id}")
                            .hasAnyRole("ALMACEN", "ADMIN") 
                        .requestMatchers(HttpMethod.DELETE, "/api/operaciones-inventario/{id}")
                            .hasAnyRole("ALMACEN", "ADMIN") 
                        .requestMatchers(HttpMethod.GET, "/api/operaciones-inventario/detalles/{idDetalle}")
                            .hasAnyRole("ALMACEN", "ADMIN") 
                        .requestMatchers(HttpMethod.PUT, "/api/operaciones-inventario/detalles/{idDetalle}")
                            .hasAnyRole("ALMACEN", "ADMIN") 
                        .requestMatchers(HttpMethod.DELETE, "/api/operaciones-inventario/detalles/{idDetalle}")
                            .hasAnyRole("ALMACEN", "ADMIN") 
                        .requestMatchers(HttpMethod.POST, "/api/operaciones-inventario/{idOperacion}/detalles")
                            .hasAnyRole("ALMACEN", "ADMIN") 
                        .requestMatchers(HttpMethod.POST, "/api/operaciones-inventario/registrar")
                            .hasAnyRole("ALMACEN", "ADMIN") 
                        .requestMatchers(HttpMethod.GET, "/api/operaciones-inventario")
                            .hasAnyRole("ALMACEN", "ADMIN") 
                        .requestMatchers(HttpMethod.GET, "/api/operaciones-inventario/operacion/{idOperacion}")
                            .hasAnyRole("ALMACEN", "ADMIN") 
                        .requestMatchers(HttpMethod.GET, "/api/operaciones-inventario/detalles")
                            .hasAnyRole("ALMACEN", "ADMIN") 

                        .requestMatchers(HttpMethod.GET, "/api/movimientos-inventario/{id}")
                            .hasAnyRole("ALMACEN", "ADMIN") 
                        .requestMatchers(HttpMethod.PUT, "/api/movimientos-inventario/{id}")
                            .hasAnyRole("ALMACEN", "ADMIN") 
                        .requestMatchers(HttpMethod.DELETE, "/api/movimientos-inventario/{id}")
                            .hasAnyRole("ALMACEN", "ADMIN") 
                        .requestMatchers(HttpMethod.GET, "/api/movimientos-inventario")
                            .hasAnyRole("ALMACEN", "ADMIN") 
                        .requestMatchers(HttpMethod.POST, "/api/movimientos-inventario")
                            .hasAnyRole("ALMACEN", "ADMIN") 
                        .requestMatchers(HttpMethod.GET, "/api/movimientos-inventario/producto/{idProducto}")
                            .hasAnyRole("ALMACEN", "ADMIN") 
                        .requestMatchers(HttpMethod.GET, "/api/movimientos-inventario/operacion/{idOperacion}")
                            .hasAnyRole("ALMACEN", "ADMIN") 
                        .requestMatchers(HttpMethod.GET, "/api/movimientos-inventario/encargado/{idEmpleado}")
                            .hasAnyRole("ALMACEN", "ADMIN") 


                        .requestMatchers(HttpMethod.GET, "/api/inventario")
                            .permitAll() // Público
                        .requestMatchers(HttpMethod.GET, "/api/inventario/producto/{idProducto}")
                            .permitAll() // Público
                        .requestMatchers(HttpMethod.GET, "/api/inventario/{idInventario}")
                            .hasAnyRole("ALMACEN", "ADMIN") 
                        .requestMatchers(HttpMethod.PUT, "/api/inventario/{idInventario}")
                            .hasAnyRole("ALMACEN", "ADMIN") 
                        .requestMatchers(HttpMethod.DELETE, "/api/inventario/{idInventario}")
                            .hasAnyRole("ALMACEN", "ADMIN") 
                        .requestMatchers(HttpMethod.POST, "/api/inventario")
                            .hasAnyRole("ALMACEN", "ADMIN") 

                        

                        .requestMatchers(HttpMethod.GET, "/api/clientes")
                            .hasAnyRole("VENTAS", "ADMIN") 
                        .requestMatchers(HttpMethod.GET, "/api/clientes/{id}")
                            .hasAnyRole("CLIENTE", "VENTAS", "ADMIN") 
                        .requestMatchers(HttpMethod.GET, "/api/clientes/email/{email}")
                            .hasAnyRole("CLIENTE", "VENTAS", "ADMIN") 
                        .requestMatchers(HttpMethod.PUT, "/api/clientes/{id}")
                            .hasAnyRole("CLIENTE", "ADMIN") 
                        .requestMatchers(HttpMethod.DELETE, "/api/clientes/{id}")
                            .hasRole("ADMIN") 


                        .requestMatchers(HttpMethod.POST, "/api/compras/online")
                            .hasAnyRole("CLIENTE", "ADMIN") 
                        

                        .requestMatchers(HttpMethod.GET, "/api/carritos")
                            .hasAnyRole("CLIENTE", "ADMIN") 
                        .requestMatchers(HttpMethod.GET, "/api/carritos/cliente/{idCliente}")
                            .hasAnyRole("CLIENTE", "ADMIN") 
                        .requestMatchers(HttpMethod.PUT, "/api/carritos/{idCarrito}")
                            .hasAnyRole("CLIENTE", "ADMIN") 
                        .requestMatchers(HttpMethod.DELETE, "/api/carritos/{idCarrito}")
                            .hasAnyRole("CLIENTE", "ADMIN") 
                        .requestMatchers(HttpMethod.PUT, "/api/carritos/{idCarrito}/detalles/{idDetalle}")
                            .hasAnyRole("CLIENTE", "ADMIN") 
                        .requestMatchers(HttpMethod.DELETE, "/api/carritos/{idCarrito}/detalles/{idDetalle}")
                            .hasAnyRole("CLIENTE", "ADMIN") 
                        .requestMatchers(HttpMethod.GET, "/api/carritos/{idCarrito}/detalles")
                            .hasAnyRole("CLIENTE", "ADMIN") 
                        .requestMatchers(HttpMethod.POST, "/api/carritos/{idCarrito}/detalles")
                            .hasAnyRole("CLIENTE", "ADMIN") 
                        .requestMatchers(HttpMethod.DELETE, "/api/carritos/{idCarrito}/detalles/eliminar")
                            .hasAnyRole("CLIENTE", "ADMIN")

                        

                        .requestMatchers(HttpMethod.POST, "/api/uploads/signed-url")
                            .hasAnyRole("ADMIN", "ALMACEN")
                        .requestMatchers(HttpMethod.POST, "/api/productos/**")
                            .hasAnyRole("ADMIN", "ALMACEN")
                        .requestMatchers(HttpMethod.PUT, "/api/productos/**")
                            .hasAnyRole("ADMIN", "ALMACEN")
                        .requestMatchers(HttpMethod.DELETE, "/api/productos/**")
                            .hasAnyRole("ADMIN", "ALMACEN")




                        .requestMatchers("/api/swagger-ui/**", "/api/docs/**").permitAll()
                        .requestMatchers("/swagger-ui/**", "/v3/api-docs/**").permitAll()





                        .requestMatchers(HttpMethod.GET, "/api/metodos-pago/{idMetodo}")
                            .permitAll() 
                        .requestMatchers(HttpMethod.PUT, "/api/metodos-pago/{idMetodo}")
                            .hasRole("ADMIN") 
                        .requestMatchers(HttpMethod.DELETE, "/api/metodos-pago/{idMetodo}")
                            .hasRole("ADMIN") 
                        .requestMatchers(HttpMethod.GET, "/api/metodos-pago")
                            .permitAll() 
                        .requestMatchers(HttpMethod.POST, "/api/metodos-pago")
                            .hasRole("ADMIN") 
                        .requestMatchers(HttpMethod.GET, "/api/metodos-pago/nombre/{nombre}")
                            .permitAll() 
                        

                        .requestMatchers(HttpMethod.PUT, "/api/empleados/{id}")
                            .hasRole("ADMIN") 
                        .requestMatchers(HttpMethod.DELETE, "/api/empleados/{id}")
                            .hasRole("ADMIN") 
                        .requestMatchers(HttpMethod.GET, "/api/empleados")
                            .hasRole("ADMIN") 
                        .requestMatchers(HttpMethod.POST, "/api/empleados")
                            .hasRole("ADMIN") 
                        .requestMatchers(HttpMethod.GET, "/api/empleados/usuario/{idUsuario}")
                            .hasAnyRole("VENTAS", "ADMIN", "ALMACEN", "PEDIDOS") 
                        .requestMatchers(HttpMethod.GET, "/api/empleados/email/{email}")
                            .hasAnyRole("VENTAS", "ADMIN", "ALMACEN", "PEDIDOS") 



                        .requestMatchers(HttpMethod.GET, "/api/categorias/{id}")
                            .permitAll() 
                        .requestMatchers(HttpMethod.PUT, "/api/categorias/{id}")
                            .hasRole("ADMIN") 
                        .requestMatchers(HttpMethod.DELETE, "/api/categorias/{id}")
                            .hasRole("ADMIN") 
                        .requestMatchers(HttpMethod.GET, "/api/categorias")
                            .permitAll() 
                        .requestMatchers(HttpMethod.POST, "/api/categorias")
                            .hasRole("ADMIN") 
                        .requestMatchers(HttpMethod.GET, "/api/categorias/nombre/{nombre}")
                            .permitAll() 


                        .requestMatchers(HttpMethod.GET, "/api/usuarios-empleados/{id}")
                            .hasRole("ADMIN") 
                        .requestMatchers(HttpMethod.PUT, "/api/usuarios-empleados/{id}")
                            .hasRole("ADMIN") 
                        .requestMatchers(HttpMethod.DELETE, "/api/usuarios-empleados/{id}")
                            .hasRole("ADMIN") 
                        .requestMatchers(HttpMethod.PUT, "/api/usuarios-empleados/desactivar/{id}")
                            .hasRole("ADMIN") 
                        .requestMatchers(HttpMethod.GET, "/api/usuarios-empleados")
                            .hasRole("ADMIN") 


                        .requestMatchers(HttpMethod.PUT, "/api/usuarios-clientes/desactivar/{id}")
                            .hasRole("ADMIN") 
                        .requestMatchers(HttpMethod.GET, "/api/usuarios-clientes")
                            .hasRole("ADMIN") 
                        .requestMatchers(HttpMethod.GET, "/api/usuarios-clientes/{id}")
                            .hasAnyRole("ADMIN", "VENTAS") 
                        .requestMatchers(HttpMethod.DELETE, "/api/usuarios-clientes/{id}")
                            .hasRole("ADMIN") 
                        .requestMatchers(HttpMethod.GET, "/api/usuarios-clientes/oauth")
                            .hasRole("ADMIN") 
                        .requestMatchers(HttpMethod.GET, "/api/usuarios-clientes/exists/email/{email}")
                            .hasRole("ADMIN") 
                        .requestMatchers(HttpMethod.GET, "/api/usuarios-clientes/email/{email}")
                            .hasAnyRole("CLIENTE", "ADMIN", "VENTAS") 


                        .anyRequest().authenticated()


                )

                
                .authenticationProvider(authProvider())


                .addFilterBefore(jwtAuthenticatorFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    @Bean
    public AuthenticationManager authenticationManager(HttpSecurity http)
            throws Exception {
        AuthenticationManagerBuilder authenticationManagerBuilder = http.getSharedObject(AuthenticationManagerBuilder.class);
        authenticationManagerBuilder
           .userDetailsService(userDetailsService)
           .passwordEncoder(passwordEncoder());
        return authenticationManagerBuilder.build();
  
    }


    @Bean
        public DaoAuthenticationProvider authProvider() {
        DaoAuthenticationProvider provider = new DaoAuthenticationProvider(userDetailsService);
        provider.setPasswordEncoder(passwordEncoder());
        return provider;
        }


    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOrigins(List.of("http://localhost:4200", "https://signusfrontend-dnrv.vercel.app", "https://signusfrontend.vercel.app/"));
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"));
        config.setAllowedHeaders(List.of("Content-Type", "Authorization"));
        config.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }
}
