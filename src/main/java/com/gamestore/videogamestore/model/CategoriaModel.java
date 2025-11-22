package com.gamestore.videogamestore.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class CategoriaModel {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nombre;
    private String descripcion;
}
