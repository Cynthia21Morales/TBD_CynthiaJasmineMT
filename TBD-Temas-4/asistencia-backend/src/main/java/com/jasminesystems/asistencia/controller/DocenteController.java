
package com.jasminesystems.asistencia.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.jasminesystems.asistencia.model.Docente;
import com.jasminesystems.asistencia.repository.DocenteRepository;

@RestController
@RequestMapping("/api/docentes")
@CrossOrigin(origins = "http://localhost:4200")
public class DocenteController {

    @Autowired
    private DocenteRepository docenteRepository;

    // REGISTRAR DOCENTE
    @PostMapping
    public ResponseEntity<Docente> crearDocente(
            @RequestBody Docente docente) {
        return ResponseEntity.ok(docenteRepository.save(docente));
    }

    // LISTAR DOCENTES
    @GetMapping
    public List<Docente> listarDocentes() {
        return docenteRepository.findAll();
    }

    // BUSCAR DOCENTE POR ID
    @GetMapping("/{id}")
    public ResponseEntity<Docente> buscarDocente(
            @PathVariable Long id) {
        return docenteRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // ACTUALIZAR DOCENTE
    @PutMapping("/{id}")
    public ResponseEntity<Docente> actualizarDocente(
            @PathVariable Long id,
            @RequestBody Docente datos) {

        return docenteRepository.findById(id).map(docente -> {
            docente.setNombre(datos.getNombre());
            return ResponseEntity.ok(docenteRepository.save(docente));
        }).orElse(ResponseEntity.notFound().build());
    }

    // ELIMINAR DOCENTE
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarDocente(
            @PathVariable Long id) {

        if (!docenteRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        docenteRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
