const CategoryService = require("../src/domain/services/CategoryService");

describe("CategoryService", () => {
  const structure = {
    id: 1,
    name: "Electrónica",
    subcategories: [
      {
        id: 2,
        name: "Computadoras",
        subcategories: [
          { id: 5, name: "Laptops", subcategories: [] },
          { id: 6, name: "Desktops", subcategories: [] },
        ],
      },
      { id: 3, name: "Celulares", subcategories: [] },
      { id: 4, name: "Accesorios", subcategories: [] },
    ],
  };

  describe("getCategoryPaths", () => {
    it("should return all category paths correctly", () => {
      const result = CategoryService.getCategoryPaths(structure);
      expect(result).toEqual([
        "Electrónica/Computadoras/Laptops",
        "Electrónica/Computadoras/Desktops",
        "Electrónica/Celulares",
        "Electrónica/Accesorios",
      ]);
    });

    it("should throw error for invalid input", () => {
      expect(() => CategoryService.getCategoryPaths(null)).toThrow();
      expect(() => CategoryService.getCategoryPaths("invalid")).toThrow();
    });
  });

  describe("findCategoryById", () => {
    it("should return the category object when found", () => {
      const result = CategoryService.findCategoryById(structure, 6);
      expect(result).toEqual({
        id: 6,
        name: "Desktops",
        subcategories: [],
      });
    });

    it("should return null when ID not found", () => {
      const result = CategoryService.findCategoryById(structure, 99);
      expect(result).toBeNull();
    });

    it("should throw error for invalid input", () => {
      expect(() => CategoryService.findCategoryById(null, 1)).toThrow();
    });
  });
});
