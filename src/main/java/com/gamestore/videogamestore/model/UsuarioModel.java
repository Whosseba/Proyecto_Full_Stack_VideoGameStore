package com.gamestore.videogamestore.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class UsuarioModel {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nombreUsuario;
    private String correo;
    private String contrasena;

    private String imagenPerfil;
}
