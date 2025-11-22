package com.gamestore.videogamestore.controller;

import com.gamestore.videogamestore.model.CategoriaModel;
import com.gamestore.videogamestore.service.CategoriaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/categorias")
@CrossOrigin("*")
public class CategoriaController {

    @Autowired
    private CategoriaService categoriaService;

    @GetMapping("/")
    public List<CategoriaModel> listarCategorias() {
        return categoriaService.obtenerCategorias();
    }

    @PostMapping("/")
    public String crearCategoria(@RequestBody CategoriaModel categoria) {
        categoriaService.guardarCategoria(categoria);
        return "Categoría creada exitosamente 👍";
    }

    @GetMapping("/{id}")
    public CategoriaModel obtenerCategoria(@PathVariable Long id) {
        return categoriaService.obtenerCategoriaPorId(id);
    }

    @PutMapping("/{id}")
    public String actualizarCategoria(@PathVariable Long id, @RequestBody CategoriaModel nuevaCategoria) {
        categoriaService.actualizarCategoria(id, nuevaCategoria);
        return "Categoría actualizada correctamente ✔️";
    }

    @DeleteMapping("/{id}")
    public String eliminarCategoria(@PathVariable Long id) {
        categoriaService.eliminarCategoria(id);
        return "Categoría eliminada 🗑️";
    }
}
