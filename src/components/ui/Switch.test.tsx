import { useState } from 'react';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Switch } from './Switch';
import { renderScreen } from '../../test/utils';

describe('Switch', () => {
  it('is a switch named by its label, described by its line, that flips on press', async () => {
    const user = userEvent.setup();
    function Harness() {
      const [on, setOn] = useState(false);
      return <Switch label="Spoken timers" description="Say it aloud." checked={on} onChange={setOn} />;
    }
    renderScreen(<Harness />);
    const sw = screen.getByRole('switch', { name: 'Spoken timers' });
    expect(sw).toHaveAccessibleDescription('Say it aloud.');
    expect(sw).toHaveAttribute('aria-checked', 'false');
    await user.click(sw);
    expect(sw).toHaveAttribute('aria-checked', 'true');
  });
});
