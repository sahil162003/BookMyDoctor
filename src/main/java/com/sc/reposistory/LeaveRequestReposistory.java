package com.sc.reposistory;

import com.sc.entity.Doctor;
import com.sc.entity.LeaveRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface LeaveRequestReposistory extends JpaRepository<LeaveRequest,Integer> {
    List<LeaveRequest> findByDoctor(Doctor doctor);

    // Check if doctor has an approved leave that covers a specific date
    List<LeaveRequest> findByDoctorAndStatusAndStartDateLessThanEqualAndEndDateGreaterThanEqual(
            Doctor doctor, String status, LocalDate date, LocalDate date2);
}
