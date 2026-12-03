package com.jasminesystems.asistencia.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.jasminesystems.asistencia.model.Horario;

public interface HorarioRepository extends JpaRepository<Horario, Long> {

    Optional<Horario> findByIdDocenteAndDia(Long idDocente, String dia);

    List<Horario> findByDia(String dia);

}