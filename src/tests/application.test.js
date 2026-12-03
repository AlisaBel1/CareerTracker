import { addApplication, deleteApplication, updateApplication } from "../services/applicationService";

describe("Application Unit Tests", () => {

  // ✅ ADD
  test("should add new application", async () => {
    // Arrange
    const app = {
      company: "Google",
      position: "Frontend Developer"
    };

    // Act
    const result = await addApplication(app);

    // Assert
    expect(result).toBeDefined();
    expect(result.company).toBe("Google");
  });

  // ❌ DUPLICATE
  test("should not allow duplicate application", async () => {
    // Arrange
    const app = {
      company: "Google",
      position: "Frontend Developer"
    };

    // Act
    await addApplication(app);
    const result = await addApplication(app);

    // Assert
    expect(result).toBeNull(); // или ошибка
  });

  // ✅ DELETE
  test("should delete application", async () => {
    // Arrange
    const id = "test-id";

    // Act
    const result = await deleteApplication(id);

    // Assert
    expect(result).toBe(true);
  });

  // ❌ DELETE NOT EXIST
  test("should fail deleting non-existent application", async () => {
    // Arrange
    const id = "wrong-id";

    // Act
    const result = await deleteApplication(id);

    // Assert
    expect(result).toBe(false);
  });

  // ✅ UPDATE
  test("should update application", async () => {
    // Arrange
    const id = "test-id";
    const newData = { status: "Interview" };

    // Act
    const result = await updateApplication(id, newData);

    // Assert
    expect(result.status).toBe("Interview");
  });

});