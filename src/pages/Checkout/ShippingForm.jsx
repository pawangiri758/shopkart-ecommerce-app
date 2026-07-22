import { useForm } from 'react-hook-form'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'

// Step 1 of checkout: collect shipping details
function ShippingForm({ defaultValues, onContinue }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues })

  return (
    <form onSubmit={handleSubmit(onContinue)} className="flex flex-col gap-4">
      <Input
        label="Full Name"
        placeholder="Jane Doe"
        error={errors.fullName?.message}
        {...register('fullName', { required: 'Full name is required' })}
      />
      <Input
        label="Address"
        placeholder="123 Main St"
        error={errors.address?.message}
        {...register('address', { required: 'Address is required' })}
      />
      <div className="grid grid-cols-2 gap-4">
        <Input
          label="City"
          placeholder="Springfield"
          error={errors.city?.message}
          {...register('city', { required: 'City is required' })}
        />
        <Input
          label="Postal Code"
          placeholder="12345"
          error={errors.postalCode?.message}
          {...register('postalCode', { required: 'Postal code is required' })}
        />
      </div>
      <Input
        label="Phone Number"
        placeholder="(555) 123-4567"
        error={errors.phone?.message}
        {...register('phone', { required: 'Phone number is required' })}
      />

      <Button type="submit" className="mt-2 w-full">
        Continue to Review
      </Button>
    </form>
  )
}

export default ShippingForm
