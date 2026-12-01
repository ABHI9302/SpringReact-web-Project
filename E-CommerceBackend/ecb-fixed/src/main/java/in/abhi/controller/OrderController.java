package in.abhi.controller;

import in.abhi.dto.OrderRequest;
import in.abhi.dto.OrderResponse;
import in.abhi.model.Orders;
import in.abhi.repository.OrderRepository;
import in.abhi.repository.ProductRepository;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderRepository orders;
    private final ProductRepository products;

    public OrderController(OrderRepository orders, ProductRepository products) {
        this.orders = orders;
        this.products = products;
    }

    // Login required (see SecurityConfig)
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public OrderResponse create(@Valid @RequestBody OrderRequest req, Authentication auth) {
        if (req.productId() != null && !products.existsById(req.productId())) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Product not found");
        }
        Orders o = new Orders();
        o.setUserEmail(auth.getName());      // email stored inside the JWT token
        o.setName(req.name().trim());
        o.setEmail(req.email().trim());
        o.setAddress(req.address().trim());
        o.setProductId(req.productId());
        return OrderResponse.from(orders.save(o));
    }

    @GetMapping("/my")
    public List<OrderResponse> mine(Authentication auth) {
        return orders.findByUserEmailOrderByCreatedAtDesc(auth.getName())
                .stream().map(OrderResponse::from).toList();
    }
}
