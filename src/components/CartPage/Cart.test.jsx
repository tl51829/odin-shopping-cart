import { useState } from 'react';
import { MemoryRouter, Routes, Route, Outlet } from 'react-router';
import { expect, test, describe } from 'vitest';
import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event'
import NavBar from '../NavBar/NavBar';
import Cart from './Cart'

// Mock a router component, because outlet..
function TestLayout() {
    const [itemsInCart, setItemsInCart] = useState({
        0: {
            id: 0,
            title: "Test Product 1",
            price: 20,
            numItems: 3
        },
        1: {
            id: 1,
            title: "Test Product 2",
            price: 10,
            numItems: 2
        }
    });

    return (
        <>
            <NavBar items={itemsInCart} />
            <Outlet context={[itemsInCart, setItemsInCart]} />
        </>
    );
}

function renderCart() {
    return render(
        <MemoryRouter initialEntries={["/cart"]}>
            <Routes>
                <Route path="/" element={<TestLayout />}>
                    <Route path="cart" element={<Cart />} />
                </Route>
            </Routes>
        </MemoryRouter>
    );
}

// Test Cart component
describe('Cart component', () => {
    test('displays products in cart', async () => {
        renderCart();
        
        expect(
            await screen.findByText("Test Product 1")
        ).toBeInTheDocument();
        expect(
            await screen.findByText("Test Product 2")
        ).toBeInTheDocument();
    });

    test('add and remove product in cart', async () => {
        // arrange
        const user = userEvent.setup();

        // act
        renderCart();
        const addQuantityBtnForProduct1 = await screen.findByRole("button", { name: "Increase Quantity for Test Product 1" });
        const minusQuantityBtnForProduct2 = await screen.findByRole("button", { name: "Decrease Quantity for Test Product 2" });
        const quantityForProduct1 = await screen.findByLabelText("Quantity for Test Product 1");
        const quantityForProduct2 = await screen.findByLabelText("Quantity for Test Product 2");

        await user.click(addQuantityBtnForProduct1);
        await user.click(minusQuantityBtnForProduct2);

        // assert
        expect(quantityForProduct1).toHaveTextContent('4');
        expect(quantityForProduct2).toHaveTextContent('1');
    });

    test('completely remove product in cart', async () => {
        // arrange
        const user = userEvent.setup();

        // act
        renderCart();
        const minusQuantityBtnForProduct1 = await screen.findByRole("button", { name: "Decrease Quantity for Test Product 1" });
        const quantityForProduct1 = await screen.findByLabelText("Quantity for Test Product 1");
        const product1 = await screen.findByText("Test Product 1");
        const product2 = await screen.findByText("Test Product 2");

        await user.click(minusQuantityBtnForProduct1);
        await user.click(minusQuantityBtnForProduct1);
        await user.click(minusQuantityBtnForProduct1);

        // assert
        expect(quantityForProduct1).not.toBeInTheDocument();
        expect(product1).not.toBeInTheDocument();
        expect(product2).toBeInTheDocument();
    });
});