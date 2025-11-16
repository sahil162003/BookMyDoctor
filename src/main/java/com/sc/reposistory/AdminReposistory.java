package com.sc.reposistory;

import com.sc.entity.Admin;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AdminReposistory extends JpaRepository<Admin,Integer> {
    Admin findByEmail(String email);

}
