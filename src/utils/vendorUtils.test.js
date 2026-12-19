
import { describe, test, expect } from "vitest";
import { searchVendors, filterByCategory } from "./vendorUtils";

const vendors = [
  {
    id: 1,
    name: "Soto Betawi",
    category: "Makanan Berat",
    description: "Soto dengan kuah gurih"
  },
  {
    id: 2,
    name: "MirukiWay",
    category: "Minuman",
    description: "Minuman boba"
  },
  {
    id: 3,
    name: "Ka-Jima Streetfood",
    category: "Jajanan",
    description: "Aneka makanan streetfood"
  }
];

describe("Pengujian pencarian tempat makan", () => {
  test("Mencari berdasarkan nama tempat makan", () => {
    const search = "Soto";
    const result = searchVendors(vendors, search);

    expect(result).toEqual([vendors[0]]);
  });

  test("Pencarian menggunakan huruf kapital", () => {
    const search = "MIRUKIWAY";
    const result = searchVendors(vendors, search);

    expect(result).toEqual([vendors[1]]);
  });

  test("Pencarian data yang tidak tersedia", () => {
    const search = "Pizza";
    const result = searchVendors(vendors, search);

    expect(result).toEqual([]);
  });
});

describe("Pengujian filter kategori", () => {
  test("Menampilkan kategori Minuman", () => {
    const category = "Minuman";
    const result = filterByCategory(vendors, category);

    expect(result).toEqual([vendors[1]]);
  });

  test("Menampilkan semua kategori", () => {
    const category = "Semua";
    const result = filterByCategory(vendors, category);

    expect(result).toEqual(vendors);
  });

  test("Kategori tidak memiliki data", () => {
    const category = "Dessert";
    const result = filterByCategory(vendors, category);

    expect(result).toEqual([]);
  });
});
