class CategoryService {
 
  static getCategoryPaths(category) {
    if (!category || typeof category !== "object") {
      throw new Error("Invalid category structure");
    }

    const result = [];

    const traverse = (node, path) => {
      const currentPath = path ? `${path}/${node.name}` : node.name;

      if (!node.subcategories || node.subcategories.length === 0) {
        result.push(currentPath);
        return;
      }

      node.subcategories.forEach((sub) => traverse(sub, currentPath));
    };

    traverse(category, "");
    return result;
  }

  static findCategoryById(category, id) {
    if (!category || typeof category !== "object") {
      throw new Error("Invalid category structure");
    }

    if (category.id === id) return category;

    if (!category.subcategories || category.subcategories.length === 0) {
      return null;
    }

    for (const sub of category.subcategories) {
      const found = this.findCategoryById(sub, id);
      if (found) return found;
    }

    return null;
  }
}

module.exports = CategoryService;


