package com.gamestore.videogamestore.controller;

import com.gamestore.videogamestore.model.CompraModel;
import com.gamestore.videogamestore.service.CompraService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/compras")
@CrossOrigin("*")
public class CompraController {

    @Autowired
    private CompraService compraService;

    @GetMapping("/")
    public List<CompraModel> listarCompras() {
        return compraService.obtenerCompras();
    }

    @PostMapping("/")
    public String registrarCompra(@RequestBody CompraModel compra) {
        compraService.guardarCompra(compra);
        return "Compra realizada exitosamente 🛒🔥";
    }

    @GetMapping("/{id}")
    public CompraModel obtenerCompra(@PathVariable Long id) {
        return compraService.obtenerCompraPorId(id);
    }
}
