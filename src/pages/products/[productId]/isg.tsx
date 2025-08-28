import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { GetStaticPropsContext } from "next";

interface ProductData {
  id: number;
  title: string;
  completed: boolean;
  userId?: number;
}

const ProductPage = ({ data }: { data: ProductData }) => {
  const router = useRouter();
  const [productData, setProductData] = useState<ProductData | null>(null);

  useEffect(() => {
    if (data) {
      setProductData(data);
    } else if (
      router.query.productId &&
      typeof router.query.productId === "string"
    ) {
      pullData(router.query.productId).then((fetchedData) => {
        setProductData(fetchedData);
      });
    }
  }, [data, router.query.productId]);

  return <div>{productData ? JSON.stringify(productData) : "Loading..."}</div>;
};

export default ProductPage;

async function pullData(id: string): Promise<ProductData> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`);
  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }
  return res.json();
}

function sleep(time: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, time);
  });
}
export async function getStaticPaths() {
  return {
    paths: [],
    fallback: true,
  };
}

export async function getStaticProps(context: GetStaticPropsContext) {
  const { productId } = context.params as { productId: string };

  try {
    const data = await pullData(productId);
    await sleep(1000);

    return {
      props: { data },
      revalidate: 5,
    };
  } catch {
    return {
      notFound: true,
    };
  }
}
