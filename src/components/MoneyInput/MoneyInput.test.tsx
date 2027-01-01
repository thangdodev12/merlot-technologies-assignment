import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { renderWithTheme } from '../../test/render'
import { MoneyInput } from './MoneyInput'

function Harness({ initial = '', onChange }: { initial?: string; onChange?: (v: string) => void }) {
  const [value, setValue] = useState(initial)

  return (
    <MoneyInput
      label="Total amount"
      value={value}
      onChange={(next) => {
        setValue(next)
        onChange?.(next)
      }}
    />
  )
}

const setup = (initial?: string) => {
  const onChange = vi.fn()
  const user = userEvent.setup()
  renderWithTheme(<Harness initial={initial} onChange={onChange} />)
  const input = screen.getByRole<HTMLInputElement>('textbox', { name: 'Total amount' })

  return { user, input, onChange }
}

describe('MoneyInput', () => {
  it('starts empty with the placeholder 0 and the name "amount"', () => {
    const { input } = setup()

    expect(input).toHaveValue('')
    expect(input).toHaveAttribute('placeholder', '0')
    expect(input).toHaveAttribute('name', 'amount')
    expect(input).toHaveAttribute('inputmode', 'decimal')
  })

  it.each([
    ['12a3', '123'],
    ['10.456', '10.45'],
    ['1.2.3', '1.23'],
    ['3500.45', '3,500.45'],
    ['1234567', '1,234,567'],
  ])('typing %s shows %s', async (typed, shown) => {
    const { user, input } = setup()

    await user.type(input, typed)

    expect(input).toHaveValue(shown)
  })

  it('reports the cleaned value without separators', async () => {
    const { user, input, onChange } = setup()

    await user.type(input, '3500.45')

    expect(onChange).toHaveBeenLastCalledWith('3500.45')
  })

  it('cleans pasted money', async () => {
    const { user, input } = setup()

    await user.click(input)
    await user.paste('$3,500.45')

    expect(input).toHaveValue('3,500.45')
  })

  it('keeps the caret next to the same digit when inserting in the middle', async () => {
    const { user, input } = setup('1234')
    expect(input).toHaveValue('1,234')

    // Caret after "2": "1,2|34"
    await user.click(input)
    input.setSelectionRange(3, 3)
    await user.keyboard('9')

    expect(input).toHaveValue('12,934')
    expect(input.selectionStart).toBe(4) // "12,9|34"
  })

  it('deletes the digit before a separator on Backspace', async () => {
    const { user, input } = setup('1234')

    // Caret right after the separator: "1,|234"
    await user.click(input)
    input.setSelectionRange(2, 2)
    await user.keyboard('{Backspace}')

    expect(input).toHaveValue('234')
    expect(input.selectionStart).toBe(0)
  })

  it('keeps the caret in place when an invalid character is typed', async () => {
    const { user, input } = setup('1234')

    await user.click(input)
    input.setSelectionRange(3, 3) // "1,2|34"
    await user.keyboard('x')

    expect(input).toHaveValue('1,234')
    expect(input.selectionStart).toBe(3)
  })

  it('can be cleared', async () => {
    const { user, input, onChange } = setup('25000')

    await user.clear(input)

    expect(input).toHaveValue('')
    expect(onChange).toHaveBeenLastCalledWith('')
  })
})
