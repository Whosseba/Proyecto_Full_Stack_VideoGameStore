package com.gamestore.videogamestore.service;

import com.gamestore.videogamestore.model.VideojuegoModel;
import com.gamestore.videogamestore.repository.VideojuegoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class VideojuegoService {

    @Autowired
    private VideojuegoRepository videojuegoRepository;

    public List<VideojuegoModel> obtenerVideojuegos() {
        return videojuegoRepository.findAll();
    }

    public VideojuegoModel guardarVideojuego(VideojuegoModel videojuego) {
        return videojuegoRepository.save(videojuego);
    }

    public VideojuegoModel obtenerVideojuegoPorId(Long id) {
        return videojuegoRepository.findById(id).orElse(null);
    }

    public VideojuegoModel actualizarVideojuego(Long id, VideojuegoModel nuevo) {
        VideojuegoModel existente = videojuegoRepository.findById(id).orElse(null);
        if (existente != null) {
            existente.setTitulo(nuevo.getTitulo());
            existente.setDescripcion(nuevo.getDescripcion());
            existente.setPrecio(nuevo.getPrecio());
            existente.setImagenUrl(nuevo.getImagenUrl());
            existente.setCategoria(nuevo.getCategoria());
            return videojuegoRepository.save(existente);
        }
        return null;
    }

    public void eliminarVideojuego(Long id) {
        videojuegoRepository.deleteById(id);
    }
}
