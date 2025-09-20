package com.CARFIWeb.onboarding.backup.ui

import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.defaultMinSize
import androidx.compose.foundation.layout.width
import androidx.compose.material.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.CARFIWeb.onboarding.backup.ui.model.MnemonicInputStatus
import com.CARFIWeb.onboarding.backup.ui.model.MnemonicWordUiState
import com.CARFIWeb.theme.CARFIWebTheme

/**
 * Component used to display a single word as part of an overall seed phrase
 */
@Composable
fun MnemonicWordCell(
  word: MnemonicWordUiState,
  shouldShowSmallText: Boolean = false,
) {
  val textStyle =
    if (shouldShowSmallText) CARFIWebTheme.typography.body3 else CARFIWebTheme.typography.body2

  val textColor = when (word.status) {
    MnemonicInputStatus.NO_INPUT -> CARFIWebTheme.colors.neutral3
    MnemonicInputStatus.CORRECT_INPUT -> CARFIWebTheme.colors.neutral1
    MnemonicInputStatus.WRONG_INPUT -> CARFIWebTheme.colors.statusCritical
  }

  Row {
    Text(
      text = "${word.num}",
      color = CARFIWebTheme.colors.neutral2,
      modifier = Modifier.defaultMinSize(minWidth = if (shouldShowSmallText) 14.dp else 16.dp),
      style = textStyle,
    )
    Spacer(modifier = Modifier.width(CARFIWebTheme.spacing.spacing16))
    Text(
      modifier = Modifier.weight(1f),
      text = word.text,
      style = textStyle,
      color = textColor
    )
  }
}
