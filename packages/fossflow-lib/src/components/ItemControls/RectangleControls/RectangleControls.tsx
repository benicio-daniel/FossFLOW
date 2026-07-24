import React from 'react';
import { Box, IconButton as MUIIconButton, Typography } from '@mui/material';
import { useRectangle } from 'src/hooks/useRectangle';
import { ColorSelector } from 'src/components/ColorSelector/ColorSelector';
import { ColorPicker } from 'src/components/ColorSelector/ColorPicker';
import { useUiStateStore } from 'src/stores/uiStateStore';
import { useModelStore } from 'src/stores/modelStore';
import { useScene } from 'src/hooks/useScene';
import { Close as CloseIcon } from '@mui/icons-material';
import { ControlsContainer } from '../components/ControlsContainer';
import { Section } from '../components/Section';
import { DeleteButton } from '../components/DeleteButton';

interface Props {
  id: string;
}

export const RectangleControls = ({ id }: Props) => {
  const uiStateActions = useUiStateStore((state) => {
    return state.actions;
  });
  const modelActions = useModelStore((state) => {
    return state.actions;
  });
  const colors = useModelStore((state) => {
    return state.colors;
  });
  const rectangle = useRectangle(id);
  const { updateRectangle, deleteRectangle } = useScene();

  // If rectangle doesn't exist, return null
  if (!rectangle) {
    return null;
  }

  // Hex currently applied to this rectangle (falls back to the first palette
  // colour), used to seed the custom colour picker.
  const activeHex =
    colors.find((color) => {
      return color.id === rectangle.color;
    })?.value ??
    colors[0]?.value ??
    '#0066cc';

  // Set a rectangle's colour from a raw hex. Rectangles reference colours by id,
  // so we add the hex to the model palette (keyed deterministically per hex, so
  // repeating a colour reuses its swatch instead of piling up duplicates) and
  // point the rectangle at it.
  const handleHexChange = (hex: string) => {
    // The model's colorSchema caps `value` at 7 chars (#rrggbb). The picker can
    // emit an 8-digit alpha hex (#rrggbbaa) — clamp to #rrggbb so the model
    // stays valid (an over-long value fails modelSchema and throws "error in
    // your model"). Rectangle fills are opaque, so dropping alpha is fine.
    const clean = (hex || '#000000').slice(0, 7).toLowerCase();
    const colorId = `hex-${clean.replace('#', '')}`;

    if (
      !colors.some((color) => {
        return color.id === colorId;
      })
    ) {
      modelActions.set({ colors: [...colors, { id: colorId, value: clean }] });
    }

    updateRectangle(rectangle.id, { color: colorId });
  };

  return (
    <ControlsContainer>
      <Box sx={{ position: 'relative' }}>
        {/* Close button */}
        <MUIIconButton
          aria-label="Close"
          onClick={() => {
            return uiStateActions.setItemControls(null);
          }}
          sx={{
            position: 'absolute',
            top: 8,
            right: 8,
            zIndex: 2
          }}
          size="small"
        >
          <CloseIcon />
        </MUIIconButton>
        <Section>
          <ColorSelector
            onChange={(color) => {
              updateRectangle(rectangle.id, { color });
            }}
            activeColor={rectangle.color}
          />
          <Box
            sx={{
              mt: 1.5,
              display: 'flex',
              alignItems: 'center',
              gap: 1
            }}
          >
            <Typography variant="body2" color="text.secondary">
              Custom hex
            </Typography>
            <ColorPicker
              value={activeHex}
              onChange={(value) => {
                return handleHexChange(value);
              }}
            />
          </Box>
        </Section>
        <Section>
          <Box>
            <DeleteButton
              onClick={() => {
                uiStateActions.setItemControls(null);
                deleteRectangle(rectangle.id);
              }}
            />
          </Box>
        </Section>
      </Box>
    </ControlsContainer>
  );
};
