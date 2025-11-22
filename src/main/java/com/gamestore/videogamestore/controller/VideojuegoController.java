package com.gamestore.videogamestore.controller;

import com.gamestore.videogamestore.model.VideojuegoModel;
import com.gamestore.videogamestore.service.VideojuegoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/videojuegos")
@CrossOrigin("*")
public class VideojuegoController {

    @Autowired
    private VideojuegoService videojuegoService;

    @GetMapping("/")
    public List<VideojuegoModel> listarVideojuegos() {
        return videojuegoService.obtenerVideojuegos();
    }

    @PostMapping("/")
    public String crearVideojuego(@RequestBody VideojuegoModel videojuego) {
        videojuegoService.guardarVideojuego(videojuego);
        return "Videojuego agregado correctamente 🎮🔥";
    }

    @GetMapping("/{id}")
    public VideojuegoModel obtenerVideojuego(@PathVariable Long id) {
        return videojuegoService.obtenerVideojuegoPorId(id);
    }

    @PutMapping("/{id}")
    public String actualizarVideojuego(@PathVariable Long id, @RequestBody VideojuegoModel nuevo) {
        videojuegoService.actualizarVideojuego(id, nuevo);
        return "Videojuego actualizado exitosamente ✔️";
    }

    @DeleteMapping("/{id}")
    public String eliminarVideojuego(@PathVariable Long id) {
        videojuegoService.eliminarVideojuego(id);
        return "Videojuego eliminado 💀🗑️";
    }
}
