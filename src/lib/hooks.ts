import useSWR from "swr";
import useSWRImmutable from "swr/immutable";
import { fetchAPI } from "./api";

export function useMe() {
  const { data, error, isLoading } = useSWR("/me", fetchAPI, {
    revalidateOnFocus: true,
  });
  return { data, error, isLoading };
}

export function useProduct(productId: string) {
  const { data, error, isLoading } = useSWRImmutable(
    `/products/${productId}`,
    fetchAPI
  );
  return { data, error, isLoading };
}
