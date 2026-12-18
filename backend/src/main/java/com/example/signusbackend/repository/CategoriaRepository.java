package com.example.signusbackend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.signusbackend.entity.Categoria;

public interface CategoriaRepository extends JpaRepository<Categoria, Integer>{
    Categoria findByNombre(String nombre);
}
