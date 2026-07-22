import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import { useAuth } from '../../hooks/useAuth'
import { updateUser } from '../../redux/slices/authSlice'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'

function Profile() {
  const { user } = useAuth()
  const dispatch = useDispatch()
  const [saved, setSaved] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      address: user?.address || '',
    },
  })

  function onSubmit(data) {
    dispatch(updateUser(data))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
      <p className="mt-1 text-sm text-gray-500">
        Update your personal information below.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-8 flex flex-col gap-4 rounded-xl border border-gray-100 bg-white p-6 shadow-sm"
      >
        <Input
          label="Full Name"
          error={errors.name?.message}
          {...register('name', { required: 'Name is required' })}
        />
        <Input
          label="Email"
          type="email"
          error={errors.email?.message}
          {...register('email', {
            required: 'Email is required',
            pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' },
          })}
        />
        <Input label="Address" placeholder="Add a shipping address" {...register('address')} />

        <div className="mt-2 flex items-center gap-4">
          <Button type="submit">Save Changes</Button>
          {saved && <span className="text-sm font-medium text-green-600">Saved!</span>}
        </div>
      </form>
    </div>
  )
}

export default Profile
