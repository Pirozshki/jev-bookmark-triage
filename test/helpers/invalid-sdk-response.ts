import type { MockTypeSafeClient } from "@/lib/mock-client";
import type { TypeSafeClient } from "@typesafe-ai/sdk";

type MockSystemOneResult = Awaited<ReturnType<MockTypeSafeClient["systemOne"]>>;
type RealSystemOneResult = Awaited<ReturnType<TypeSafeClient["systemOne"]>>;

export function invalidMockSystemOneResult(answers: unknown): MockSystemOneResult {
  return { answers } as unknown as MockSystemOneResult;
}

export function invalidRealSystemOneResult(answers: unknown): RealSystemOneResult {
  return { answers } as unknown as RealSystemOneResult;
}
