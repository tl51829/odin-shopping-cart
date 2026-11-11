import { vi, describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event'
import { MemoryRouter, Routes, Route, Outlet } from "react-router";
import { useState } from "react";
import Shop from "./Shop";
import NavBar from '../NavBar/NavBar';

// Mock fetch globally in this test file to return fixed product(s)
vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
    ok: true,
    json: async () => [
        {
            id: 1,
            title: "Test Product 1",
            category: "electronics",
            price: 50,
            image: "#",
            rating: { rate: 4.5, count: 100 }
        },
        {
            id: 2,
            title: "Test Product 2",
            category: "clothing",
            price: 500,
            image: "#",
            rating: { rate: 3.2, count: 100 }
        }
    ]
}));

// Mock a router component, because outlet..
function TestLayout() {
    const [itemsInCart, setItemsInCart] = useState({});

    return (
        <>
            <NavBar items={itemsInCart} />
            <Outlet context={[itemsInCart, setItemsInCart]} />
        </>
    );
}

function renderShop() {
    return render(
        <MemoryRouter initialEntries={["/shop"]}>
            <Routes>
                <Route path="/" element={<TestLayout />}>
                    <Route path="shop" element={<Shop />} />
                </Route>
            </Routes>
        </MemoryRouter>
    );
}

// Test Shop component
describe('Shop component', () => {
    test('displays products', async () => {
        renderShop();

        expect(screen.getByText("Loading...")).toBeInTheDocument();
        expect(
            await screen.findByRole('heading', { name: /Test Product 1/ })
        ).toBeInTheDocument();
        expect(
            await screen.findByRole('heading', { name: /Test Product 2/ })
        ).toBeInTheDocument();
    });

    test('updates number beside cart after adding 1 product', async () => {
        // arange
        const user = userEvent.setup();

        // act
        renderShop();
        const quantityInput = await screen.findByRole('spinbutton', {
            name: /Quantity for Test Product 2/i
        });

        await user.type(quantityInput, '2');
        await user.click(screen.getAllByRole('button', { name: /Add to Cart/i })[1]);

        // assert
        expect(quantityInput).toHaveValue(2);
        expect(screen.getByLabelText(/Cart, 2 items/i)).toBeInTheDocument();
    });

    test('updates number beside cart after adding multiple products', async () => {
        // arange
        const user = userEvent.setup();

        // act
        renderShop();
        const quantityInput1 = await screen.findByLabelText(/Quantity for Test Product 1/i);
        const quantityInput2 = await screen.findByLabelText(/Quantity for Test Product 2/i);
        const addToCartButtons = await screen.findAllByRole('button', { name: /Add to Cart/i });

        await user.type(quantityInput1, '2');
        await user.click(addToCartButtons[0]);
        await user.type(quantityInput2, '3');
        await user.click(addToCartButtons[1]);

        // assert
        expect(quantityInput1).toHaveValue(2);
        expect(quantityInput2).toHaveValue(3);
        expect(screen.getByLabelText(/Cart, 5 items/i)).toBeInTheDocument();
    });
});