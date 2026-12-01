package in.abhi;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

// "h2" profile = in-memory database, so the test does not need MySQL running
@SpringBootTest
@ActiveProfiles("h2")
class ECommerceBackendApplicationTests {

    @Test
    void contextLoads() {
    }
}
