import { getApplications, searchApplications } from "../services/applicationService";

describe("Integration Tests", () => {

  test("should return all applications", async () => {
    // Arrange & Act
    const apps = await getApplications();

    // Assert
    expect(apps.length).toBeGreaterThan(0);
  });

  test("should search application by company", async () => {
    // Arrange
    const query = "Google";

    // Act
    const result = await searchApplications(query);

    // Assert
    expect(result.some(app => app.company === "Google")).toBe(true);
  });

  test("should filter applications by status", async () => {
    // Arrange
    const status = "Applied";

    // Act
    const result = await getApplications(status);

    // Assert
    expect(result.every(app => app.status === status)).toBe(true);
  });

});

describe("Error Handling Tests", () => {

  test("should fail when adding empty application", async () => {
    // Arrange
    const app = {};

    // Act
    const result = await addApplication(app);

    // Assert
    expect(result).toBeNull();
  });

  test("should return empty when searching non-existent data", async () => {
    // Arrange
    const query = "NON_EXISTENT_COMPANY";

    // Act
    const result = await searchApplications(query);

    // Assert
    expect(result.length).toBe(0);
  });

});