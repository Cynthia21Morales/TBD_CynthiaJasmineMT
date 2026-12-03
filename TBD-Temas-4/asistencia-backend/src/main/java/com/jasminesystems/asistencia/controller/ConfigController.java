
package com.jasminesystems.asistencia.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.jasminesystems.asistencia.model.Horario;
import com.jasminesystems.asistencia.model.Materia;
import com.jasminesystems.asistencia.repository.HorarioRepository;
import com.jasminesystems.asistencia.repository.MateriaRepository;

@RestController
@RequestMapping("/api")
public class ConfigController {

    @Autowired
    private HorarioRepository horarioRepo;

    @Autowired
    private MateriaRepository materiaRepo;

    // ================= MATERIAS =================

    @PostMapping("/materia")
    public ResponseEntity<Materia> crearMateria(@RequestBody Materia materia) {
        return ResponseEntity.ok(materiaRepo.save(materia));
    }

    @GetMapping("/materias")
    public List<Materia> listarMaterias() {
        return materiaRepo.findAll();
    }

    @GetMapping("/materia/{id}")
    public ResponseEntity<Materia> buscarMateria(@PathVariable Long id) {
        return materiaRepo.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/materia/{id}")
    public ResponseEntity<Materia> actualizarMateria(
            @PathVariable Long id,
            @RequestBody Materia datos) {

        return materiaRepo.findById(id).map(materia -> {
            materia.setNombre(datos.getNombre());
            return ResponseEntity.ok(materiaRepo.save(materia));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/materia/{id}")
    public ResponseEntity<Void> eliminarMateria(@PathVariable Long id) {
        if (!materiaRepo.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        materiaRepo.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // ================= HORARIOS =================

    @PostMapping("/horario")
    public ResponseEntity<Horario> crearHorario(@RequestBody Horario horario) {
        return ResponseEntity.ok(horarioRepo.save(horario));
    }

    @GetMapping("/horarios")
    public List<Horario> listarHorarios() {
        return horarioRepo.findAll();
    }

    @GetMapping("/horario/{id}")
    public ResponseEntity<Horario> buscarHorario(@PathVariable Long id) {
        return horarioRepo.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/horario/{id}")
    public ResponseEntity<Horario> actualizarHorario(
            @PathVariable Long id,
            @RequestBody Horario datos) {

        return horarioRepo.findById(id).map(horario -> {
            horario.setId_docente(datos.getId_docente());
            horario.setId_materia(datos.getId_materia());
            horario.setDia(datos.getDia());
            horario.setHora_entrada(datos.getHora_entrada());
            horario.setHora_salida(datos.getHora_salida());

            return ResponseEntity.ok(horarioRepo.save(horario));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/horario/{id}")
    public ResponseEntity<Void> eliminarHorario(@PathVariable Long id) {
        if (!horarioRepo.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        horarioRepo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
