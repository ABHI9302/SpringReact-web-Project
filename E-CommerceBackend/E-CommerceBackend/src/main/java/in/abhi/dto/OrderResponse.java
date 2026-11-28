package in.abhi.dto;
import jakarta.validation.constraints.*;
public record OrderResponse(
        @NotBlank(message = "Name is required") String name,
        @NotBlank @Email(message = "Enter a valid email") String email,
        @NotBlank(message = "Address is required") String address,
        Long productId) { }
