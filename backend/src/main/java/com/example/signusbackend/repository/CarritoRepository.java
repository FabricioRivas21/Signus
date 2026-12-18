package com.example.signusbackend.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.signusbackend.entity.Carrito;
import com.example.signusbackend.entity.Cliente;

public interface CarritoRepository extends JpaRepository<Carrito, Integer>{
    Optional<Carrito> findByCliente(Cliente cliente);

    boolean existsByCliente(Cliente cliente);
}
