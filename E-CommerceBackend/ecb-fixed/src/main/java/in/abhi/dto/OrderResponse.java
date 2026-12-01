package in.abhi.dto;

import in.abhi.model.Orders;
import java.time.LocalDateTime;

public record OrderResponse(
        Long id,
        String name,
        String email,
        String address,
        Long productId,
        LocalDateTime createdAt) {

    public static OrderResponse from(Orders o) {
        return new OrderResponse(o.getId(), o.getName(), o.getEmail(), o.getAddress(),
                o.getProductId(), o.getCreatedAt());
    }
}
