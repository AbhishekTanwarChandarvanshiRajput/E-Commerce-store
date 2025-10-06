import { Box, Button, Grid, LinearProgress, Rating } from "@mui/material";
import ProductReviewCard from "./ProductReviewCard";
import { mens_kurta } from "../../../Data/mens_kurta";
import HomeSectionCard from "../HomeSectionCard/HomeSectionCard";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { findProductsById } from "../../../State/Product/Action";
import { addItemToCart } from "../../../State/Cart/Action";

const prod = {
  name: "Basic Tee 6-Pack",
  href: "#",
  breadcrumbs: [
    { id: 1, name: "Men", href: "#" },
    { id: 2, name: "Clothing", href: "#" },
  ],
  images: [
    {
      src: "https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-secondary-product-shot.jpg",
      alt: "Two each of gray, white, and black shirts laying flat.",
    },
    {
      src: "https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-tertiary-product-shot-01.jpg",
      alt: "Model wearing plain black basic tee.",
    },
    {
      src: "https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-tertiary-product-shot-02.jpg",
      alt: "Model wearing plain gray basic tee.",
    },
    {
      src: "https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-02-featured-product-shot.jpg",
      alt: "Model wearing plain white basic tee.",
    },
  ],
  sizes: [
    { name: "S", inStock: true },
    { name: "M", inStock: true },
    { name: "L", inStock: true },
    { name: "XL", inStock: true },
  ],
  description:
    "The Basic Tee 6-Pack allows you to fully express your vibrant personality with three grayscale options.",
  highlights: [
    "Hand cut and sewn locally",
    "Dyed with our proprietary colors",
    "Pre-washed & pre-shrunk",
    "Ultra-soft 100% cotton",
  ],
  details:
    "The 6-Pack includes two black, two white, and two heather gray Basic Tees.",
  price: 199,
};

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function ProductDetail() {
  const [selectedSize, setSelectedSize] = useState("");
  const navigate = useNavigate();
  const params = useParams();
  const dispatch = useDispatch();
  const {product}=useSelector(store=>store);

const handleAddToCart = async () => {
  if (!selectedSize) {
    alert("Please select a size");
    return;
  }

  const data = { productId: params.productId, size: selectedSize.name, quantity: 1 };
  
  try {
    // Dispatch returns a promise
    await dispatch(addItemToCart(data));
    navigate("/cart"); // Navigate only after cart is updated
  } catch (error) {
    console.error("Add to cart error:", error);
  }
};

  useEffect(() => {
    dispatch(findProductsById(params.productId));
  }, [params.productId]);

  return (
    <div className="bg-white lg:px-20">
      <div className="pt-6">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb">
          <ol className="mx-auto flex max-w-2xl items-center space-x-2 px-4 sm:px-6 lg:max-w-7xl lg:px-8">
            {prod.breadcrumbs.map((breadcrumb) => (
              <li key={breadcrumb.id}>
                <div className="flex items-center">
                  <a
                    href={breadcrumb.href}
                    className="mr-2 text-sm font-medium text-gray-900"
                  >
                    {breadcrumb.name}
                  </a>
                  <svg
                    fill="currentColor"
                    width={16}
                    height={20}
                    viewBox="0 0 16 20"
                    className="h-5 w-4 text-gray-300"
                  >
                    <path d="M5.697 4.34L8.98 16.532h1.327L7.025 4.341H5.697z" />
                  </svg>
                </div>
              </li>
            ))}
            <li className="text-sm">
              <a
                href={prod.href}
                aria-current="page"
                className="font-medium text-gray-500 hover:text-gray-600"
              >
                {prod.name}
              </a>
            </li>
          </ol>
        </nav>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-x-5 gap-y-10 pt-10">
          {/* Image gallery */}
          <div className="flex flex-col items-center">
            <div className="overflow-hidden rounded-lg max-w-[30rem] max-h-[35rem]">
              <img
               src={product.product?.imageUrl}
                alt={prod.images[0].alt}
               
                className="w-full h-full rounded-lg object-cover"
              />
            </div>
            <div className="flex flex-wrap space-x-5 justify-center mt-4">
              {prod.images.map((item, idx) => (
                <div
                  key={idx}
                  className="aspect-h-2 aspect-w-3 overflow-hidden rounded-lg w-20 h-20 mt-2"
                >
                  <img
                    alt={item.alt}
                    src={item.src}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product info */}
          <div className="lg:col-span-1 mx-auto max-w-2xl px-4 pb-16 sm:px-6 lg:max-w-7xl lg:px-8 lg:pb-24">
            <h1 className="text-lg lg:text-xl font-semibold text-gray-900">
              {product.product?.brand}
            </h1>
            <h2 className="text-lg lg:text-xl text-gray-900 opacity-60">
              {product.product?.title}
            </h2>

            <div className="flex space-x-5 items-center text-lg lg:text-xl text-gray-900 mt-6">
              <p className="font-semibold">&#8377;{product.product?.discountedPrice}</p>
              <p className="opacity-50 line-through">&#8377;{product.product?.price}</p>
              <p className="text-green-600 font-semibold">{product.product?.discountPersent}% off</p>
            </div>

            {/* Reviews */}
            <div className="mt-6 flex items-center space-x-3">
              <Rating name="read-only" value={3.5} readOnly />
              <p className="opacity-50 text-sm">5650 Ratings</p>
              <p className="ml-3 text-sm font-medium text-indigo-600 hover:text-indigo-500">
                3870 Reviews
              </p>
            </div>

            {/* Sizes */}
            <div className="mt-10">
              <h3 className="text-sm font-medium text-gray-900">Size</h3>
              <fieldset className="mt-4">
                <div className="grid grid-cols-4 gap-3">
                  {prod.sizes.map((size) => (
                    <label
                      key={size.name}
                      className={classNames(
                        "group relative flex items-center justify-center rounded-md border border-gray-300 bg-white p-3",
                        selectedSize.name === size.name
                          ? "border-indigo-600 bg-indigo-600 text-white"
                          : "text-gray-900"
                      )}
                    >
                      <input
                        type="radio"
                        name="size"
                        value={size.name}
                        disabled={!size.inStock}
                        onChange={() => setSelectedSize(size)}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                      <span className="text-sm font-medium uppercase">
                        {size.name}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>

            <Button
              onClick={handleAddToCart}
              variant="contained"
              sx={{ px: "2rem", py: "1rem", bgcolor: "#9155fd", mt: 5 }}
            >
              Add To Cart
            </Button>

            {/* Description */}
            <div className="mt-10">
              <h3 className="text-sm font-medium text-gray-900">Description</h3>
              <p className="text-base text-gray-900 mt-2">{prod.description}</p>

              <h3 className="text-sm font-medium text-gray-900 mt-6">Highlights</h3>
              <ul className="list-disc pl-4 mt-2 space-y-1">
                {prod.highlights.map((highlight) => (
                  <li key={highlight} className="text-gray-600">
                    {highlight}
                  </li>
                ))}
              </ul>

              <h3 className="text-sm font-medium text-gray-900 mt-6">Details</h3>
              <p className="text-gray-600 mt-2">{prod.details}</p>
            </div>
          </div>
        </section>

<section className="mt-10">
  <h1 className="font-semibold text-lg pb-4">Recent Review & Rating</h1>
  <div className="border p-5 flex justify-between">
    {/* Left Side - RAM Review Cards */}
    <div className="flex-1 space-y-5">
      {[1, 2, 3].map((_, idx) => (
        <ProductReviewCard key={idx} />
      ))}
    </div>

    {/* Right Side - Product Rating completely at right edge */}
    <div className="ml-6 w-[350px] flex flex-col items-end">
      <h2 className="text-xl font-semibold pb-4 text-right">
        Product Rating
      </h2>

      {/* Rating stars + total count */}
      <div className="flex items-center justify-end space-x-2 mb-6">
        <p className="opacity-60 text-sm">594,480 Ratings</p>
        <Rating name="half-rating" value={4.5} readOnly precision={0.5} />
      </div>

      {/* Progress Bars */}
      <Box mt={2} className="w-full">
        {[
          { label: "Excellent", value: 80, color: "#4caf50" },
          { label: "Good", value: 60, color: "#2196f3" },
          { label: "Average", value: 40, color: "#ff9800" },
          { label: "Poor", value: 20, color: "#f44336" },
        ].map((item, index) => (
          <div key={index} className="flex items-center mb-2 w-full">
            <p className="text-sm font-medium w-20">{item.label}</p>
            <LinearProgress
              variant="determinate"
              value={item.value}
              sx={{
                flex: 1,
                height: 10,
                borderRadius: 5,
                backgroundColor: "#e0e0e0",
                "& .MuiLinearProgress-bar": { backgroundColor: item.color },
              }}
            />
            <p className="text-sm font-medium w-10 text-right ml-2">
              {item.value}%
            </p>
          </div>
        ))}
      </Box>
    </div>
  </div>
</section>

        {/* Similar Products */}
        <section className="pt-10">
          <h1 className="py-5 text-xl font-bold">Similar Products</h1>
          <div className="flex flex-wrap gap-5">
            {mens_kurta.map((item, idx) => (
              <HomeSectionCard key={idx} product={item} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
