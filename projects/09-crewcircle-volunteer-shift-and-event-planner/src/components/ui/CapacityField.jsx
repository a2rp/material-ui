/* CapacityField.jsx - Wraps Base UI NumberField parts in the app's Material-style field. */
import { NumberField as BaseNumberField } from "@base-ui/react/number-field";
import { FiMinus, FiPlus } from "react-icons/fi";

const CapacityField = ({ value, onChange, label = "Volunteers needed" }) => (
    <div className="capacity-field">
        <label htmlFor="shift-capacity">{label}</label>
        <BaseNumberField.Root
            id="shift-capacity"
            value={value}
            min={1}
            max={24}
            onValueChange={(nextValue) => onChange(nextValue ?? 1)}
            className="capacity-control"
        >
            <BaseNumberField.Group className="capacity-group">
                <BaseNumberField.Decrement
                    className="capacity-stepper"
                    aria-label="Decrease volunteer capacity"
                >
                    <FiMinus aria-hidden="true" />
                </BaseNumberField.Decrement>
                <BaseNumberField.Input
                    className="capacity-input"
                    aria-label={label}
                />
                <BaseNumberField.Increment
                    className="capacity-stepper"
                    aria-label="Increase volunteer capacity"
                >
                    <FiPlus aria-hidden="true" />
                </BaseNumberField.Increment>
            </BaseNumberField.Group>
        </BaseNumberField.Root>
    </div>
);

export default CapacityField;
