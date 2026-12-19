
export function searchVendors(vendors, search) {
  return vendors.filter((vendor) =>
    vendor.name.toLowerCase().includes(search.toLowerCase()) ||
    vendor.description.toLowerCase().includes(search.toLowerCase())
  );
}

export function filterByCategory(vendors, category) {
  if (category === "Semua") {
    return vendors;
  }

  return vendors.filter((vendor) =>
    vendor.category === category
  );
}
