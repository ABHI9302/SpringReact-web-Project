package in.abhi.repository;

import in.abhi.model.Orders;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRepository extends JpaRepository<Orders, Long> {
    List<Orders> findByUserEmailOrderByCreatedAtDesc(String userEmail);
}
