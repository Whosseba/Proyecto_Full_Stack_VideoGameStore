package com.gamestore.videogamestore.service;

import com.gamestore.videogamestore.model.TarjetaModel;
import com.gamestore.videogamestore.repository.TarjetaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TarjetaService {

    @Autowired
    private TarjetaRepository tarjetaRepository;

    public List<TarjetaModel> obtenerTarjetas() {
        return tarjetaRepository.findAll();
    }

    public TarjetaModel guardarTarjeta(TarjetaModel tarjeta) {
        return tarjetaRepository.save(tarjeta);
    }

    public TarjetaModel obtenerTarjetaPorId(Long id) {
        return tarjetaRepository.findById(id).orElse(null);
    }

    public TarjetaModel actualizarTarjeta(Long id, TarjetaModel nueva) {
        TarjetaModel existente = tarjetaRepository.findById(id).orElse(null);
        if (existente != null) {
            // Update fields as needed
            return tarjetaRepository.save(existente);
        }
        return null;
    }

    public void eliminarTarjeta(Long id) {
        tarjetaRepository.deleteById(id);
    }
}
