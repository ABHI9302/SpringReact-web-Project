package in.abhi.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import java.time.LocalDateTime;
import lombok.Data;

@Entity
@Data
public class Orders {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String userEmail;   // who placed the order (taken from the JWT token)
    private String name;
    private String email;
    private String address;
    private Long productId;
    private LocalDateTime createdAt = LocalDateTime.now();
}
