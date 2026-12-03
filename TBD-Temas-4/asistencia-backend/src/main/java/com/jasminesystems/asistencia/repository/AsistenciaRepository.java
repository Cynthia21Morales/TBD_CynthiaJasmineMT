package com.jasminesystems.asistencia.repository;

import java.time.LocalDate;

import org.springframework.data.jpa.repository.JpaRepository;

import com.jasminesystems.asistencia.model.Asistencia;

public interface AsistenciaRepository extends JpaRepository<Asistencia, Long> {

    boolean existsByIdDocenteAndFecha(Long IdDocente, LocalDate fecha);

}