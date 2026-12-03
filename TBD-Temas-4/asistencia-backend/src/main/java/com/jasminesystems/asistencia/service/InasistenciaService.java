package com.jasminesystems.asistencia.service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import com.jasminesystems.asistencia.model.Asistencia;
import com.jasminesystems.asistencia.model.Horario;
import com.jasminesystems.asistencia.repository.AsistenciaRepository;
import com.jasminesystems.asistencia.repository.HorarioRepository;

@Service
public class InasistenciaService {

    @Autowired
    private AsistenciaRepository asistenciaRepository;

    @Autowired
    private HorarioRepository horarioRepository;

    @Scheduled(fixedRate = 60000) // se ejecuta cada minuto
    public void verificarInasistencias() {

        LocalDate fecha = LocalDate.now();
        LocalTime horaActual = LocalTime.now();
        String dia = fecha.getDayOfWeek().toString().toLowerCase();

        List<Horario> horarios = horarioRepository.findByDia(dia);

        for(Horario horario : horarios){

            LocalTime limite = horario.getHora_entrada().plusMinutes(20);

            if(horaActual.isAfter(limite)){

                boolean existe = asistenciaRepository
        .existsByIdDocenteAndFecha(horario.getId_docente(), fecha);

                if(!existe){

                    Asistencia asistencia = new Asistencia();
                    asistencia.setIdDocente(horario.getId_docente());
                    asistencia.setFecha(fecha);
                    asistencia.setHora_detectada(horaActual);
                    asistencia.setEstado("INASISTENCIA");

                    asistenciaRepository.save(asistencia);

                }
            }
        }
    }
}