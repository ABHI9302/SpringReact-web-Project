package in.abhi.config;

import in.abhi.model.Product;
import in.abhi.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

/** Inserts sample products the first time the app starts (when the table is empty). */
@Component
public class DataLoader implements CommandLineRunner {

    private final ProductRepository repo;

    public DataLoader(ProductRepository repo) {
        this.repo = repo;
    }

    @Override
    public void run(String... args) {
        if (repo.count() > 0) return;
        add("p-1.jpg", "Boat Headphone", 120, 5.0, "white");
        add("p-2.jpg", "Rocky Mountain", 420, 4.5, "Red");
        add("p-3.jpg", "Goggles", 320, 4.7, "brown");
        add("p-4.jpg", "Printed", 220, 4.4, "Yellow");
        add("p-5.jpg", "Smart Watch", 220, 4.5, "Pink");
        add("p-7.jpg", "Gaming Console", 520, 4.8, "Black");
        add("p-9.jpg", "Wireless Speaker", 180, 4.3, "Blue");
    }

    private void add(String img, String title, double price, double rating, String color) {
        Product p = new Product();
        p.setImg(img);
        p.setTitle(title);
        p.setPrice(price);
        p.setRating(rating);
        p.setColor(color);
        repo.save(p);
    }
}
