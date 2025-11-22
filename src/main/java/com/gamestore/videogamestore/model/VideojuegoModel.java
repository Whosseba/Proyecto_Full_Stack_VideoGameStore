package com.gamestore.videogamestore.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class VideojuegoModel {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String titulo;
    private String descripcion;
    private Double precio;
    private String imagenUrl; 

    @ManyToOne
    @JoinColumn(name = "categoria_id")
    private CategoriaModel categoria;
}
