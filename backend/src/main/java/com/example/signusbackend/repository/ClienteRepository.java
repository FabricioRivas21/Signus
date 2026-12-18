package com.example.signusbackend.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.example.signusbackend.entity.Cliente;

public interface ClienteRepository extends JpaRepository<Cliente, Integer>{

    @Query("SELECT c FROM Cliente c WHERE c.usuarioCliente.email = :email")
    Optional<Cliente> findByUsuarioClienteEmail(String email);
}
