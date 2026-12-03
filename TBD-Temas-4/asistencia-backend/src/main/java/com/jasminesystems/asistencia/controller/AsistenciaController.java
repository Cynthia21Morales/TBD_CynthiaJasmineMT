
package com.jasminesystems.asistencia.controller;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.jasminesystems.asistencia.model.Asistencia;
import com.jasminesystems.asistencia.repository.AsistenciaRepository;
import com.jasminesystems.asistencia.repository.HorarioRepository;

@RestController
@RequestMapping("/api")
public class AsistenciaController {

    @Autowired
    private AsistenciaRepository asistenciaRepository;

    @Autowired
    private HorarioRepository horarioRepository;

    // REGISTRAR ASISTENCIA AUTOMATICAMENTE
    @PostMapping("/registrar-asistencia")
    public ResponseEntity<Asistencia> registrarAsistencia(
            @RequestBody Asistencia asistencia) {

        LocalDate fechaActual = LocalDate.now();
        LocalTime horaActual = LocalTime.now();

        asistencia.setFecha(fechaActual);
        asistencia.setHora_detectada(horaActual);

        String diaSemana = fechaActual.getDayOfWeek().getDisplayName(
                java.time.format.TextStyle.FULL,
                new java.util.Locale("es", "ES")
        );

        horarioRepository.findByIdDocenteAndDia(
                asistencia.getIdDocente(), diaSemana
        ).ifPresent(horario -> {

            if (horaActual.isAfter(
                    horario.getHora_entrada().plusMinutes(10))) {
                asistencia.setEstado("RETARDO");
            } else {
                asistencia.setEstado("PRESENTE");
            }
        });

        if (asistencia.getEstado() == null) {
            asistencia.setEstado("SIN HORARIO");
        }

        Asistencia guardada = asistenciaRepository.save(asistencia);

        return ResponseEntity.ok(guardada);
    }

    // CONSULTAR TODAS LAS ASISTENCIAS
    @GetMapping("/asistencias")
    public List<Asistencia> listarAsistencias() {
        return asistenciaRepository.findAll();
    }

    // BUSCAR ASISTENCIA POR ID
    @GetMapping("/asistencia/{id}")
    public ResponseEntity<Asistencia> buscarAsistencia(
            @PathVariable Long id) {

        return asistenciaRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // ACTUALIZAR ASISTENCIA
    @PutMapping("/asistencia/{id}")
    public ResponseEntity<Asistencia> actualizarAsistencia(
            @PathVariable Long id,
            @RequestBody Asistencia datos) {

        return asistenciaRepository.findById(id).map(asistencia -> {

            asistencia.setIdDocente(datos.getIdDocente());
            asistencia.setFecha(datos.getFecha());
            asistencia.setHora_detectada(datos.getHora_detectada());
            asistencia.setEstado(datos.getEstado());

            return ResponseEntity.ok(
                    asistenciaRepository.save(asistencia));

        }).orElse(ResponseEntity.notFound().build());
    }

    // ELIMINAR ASISTENCIA
    @DeleteMapping("/asistencia/{id}")
    public ResponseEntity<Void> eliminarAsistencia(
            @PathVariable Long id) {

        if (!asistenciaRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        asistenciaRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
