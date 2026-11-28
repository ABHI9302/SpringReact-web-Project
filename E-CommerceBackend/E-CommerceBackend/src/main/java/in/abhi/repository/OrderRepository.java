package in.abhi.repository;

import java.util.List;


import org.hibernate.query.Order;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRepository extends JpaRepository<Order,Long> {
    List<Order>findByUserEmailOrderByCreatedAtDesc(String userEmail);


}
