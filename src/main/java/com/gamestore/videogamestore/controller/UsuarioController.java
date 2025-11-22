package com.gamestore.videogamestore.controller;

import com.gamestore.videogamestore.model.UsuarioModel;
import com.gamestore.videogamestore.service.UsuarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/usuarios")
@CrossOrigin("*")
public class UsuarioController {

    @Autowired
    private UsuarioService usuarioService;

    @GetMapping("/")
    public List<UsuarioModel> listarUsuarios() {
        return usuarioService.obtenerUsuarios();
    }

    @PostMapping("/")
    public String crearUsuario(@RequestBody UsuarioModel usuario) {
        usuarioService.guardarUsuario(usuario);
        return "Usuario creado exitosamente 🧑‍💻🎉";
    }

    @GetMapping("/{id}")
    public UsuarioModel obtenerUsuario(@PathVariable Long id) {
        return usuarioService.obtenerUsuarioPorId(id);
    }

    @PutMapping("/{id}")
    public String actualizarUsuario(@PathVariable Long id, @RequestBody UsuarioModel nuevo) {
        usuarioService.actualizarUsuario(id, nuevo);
        return "Usuario actualizado correctamente ✔️";
    }

    @DeleteMapping("/{id}")
    public String eliminarUsuario(@PathVariable Long id) {
        usuarioService.eliminarUsuario(id);
        return "Usuario eliminado 🗑️";
    }
}
