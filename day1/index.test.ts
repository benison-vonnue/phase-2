import { getAllArguements, commandCallbacks } from "./index";
import { describe, expect, jest, test, afterEach } from "@jest/globals";

const mockFn = jest.fn();
const spyInstance = jest.spyOn(console, "log");

afterEach(() => {
  jest.resetAllMocks();
});

describe("Testing Day 1 Tasks", () => {
  test("Testing Get All Arguement Func", () => {
    expect(getAllArguements()).toHaveLength(0);
    const args: Array<string> = ["--dir", "--env"];
    args.forEach((element) => {
      (process.argv as Array<string>).push(element);
    });

    expect(getAllArguements()).toHaveLength(2);
  });

  test("Testing --version callbacks", () => {
    spyInstance.mockImplementation(mockFn);
    commandCallbacks["--version"]();
    expect(mockFn.mock.calls).toHaveLength(2);
    expect(mockFn.mock.calls[0][0]).toBe("System Version : ");
  });

  test("Testing --dir callback", () => {
    spyInstance.mockImplementation(mockFn);
    commandCallbacks["--dir"]();
    expect(mockFn.mock.calls).toHaveLength(1);
    expect(mockFn.mock.calls[0][0]).toBe(
      "Current Directory: /home/benison.abraham/Desktop/Benison/phase-2/day1",
    );
  });

  test("Testing --os callback", () => {
    spyInstance.mockImplementation(mockFn);
    commandCallbacks["--os"]();
    expect(mockFn.mock.calls).toHaveLength(1);
    expect(
      (mockFn.mock.calls[0][0] as string).startsWith("System OS :"),
    ).toBeTruthy();
  });

  test("Testing --env callback", () => {
    spyInstance.mockImplementation(mockFn);
    commandCallbacks["--env"]();
    expect(mockFn.mock.calls).toHaveLength(1);
    expect(mockFn.mock.calls[0][0]).toBe("Environment: test");
  });
});
