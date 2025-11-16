package com.sc.reposistory;

import com.sc.entity.Comment;
import com.sc.entity.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CommentReposistory extends JpaRepository<Comment,Integer> {
    List<Comment> findByDoctor(Doctor doctor);
}
