package com.gamestore.videogamestore.controller;

import com.gamestore.videogamestore.model.TarjetaModel;
import com.gamestore.videogamestore.service.TarjetaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/tarjetas")
@CrossOrigin("*")
public class TarjetaController {

    @Autowired
    private TarjetaService tarjetaService;

    @GetMapping("/")
    public List<TarjetaModel> listarTarjetas() {
        return tarjetaService.obtenerTarjetas();
    }

    @PostMapping("/")
    public String crearTarjeta(@RequestBody TarjetaModel tarjeta) {
        tarjetaService.guardarTarjeta(tarjeta);
        return "Tarjeta registrada correctamente 💳✔️";
    }

    @DeleteMapping("/{id}")
    public String eliminarTarjeta(@PathVariable Long id) {
        tarjetaService.eliminarTarjeta(id);
        return "Tarjeta eliminada 🗑️";
    }
}
