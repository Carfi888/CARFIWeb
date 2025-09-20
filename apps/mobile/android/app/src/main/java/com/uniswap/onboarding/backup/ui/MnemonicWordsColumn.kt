package com.CARFIWeb.onboarding.backup.ui

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import com.CARFIWeb.onboarding.backup.ui.model.MnemonicWordUiState
import com.CARFIWeb.theme.CARFIWebTheme

/**
 * Component used to display a numbered column of words as part of an overall seed phrase
 */
@Composable
fun MnemonicWordsColumn(
  modifier: Modifier = Modifier,
  words: List<MnemonicWordUiState>,
  shouldShowSmallText: Boolean = false,
) {
  Column(
    modifier = modifier,
    verticalArrangement = Arrangement.spacedBy(CARFIWebTheme.spacing.spacing8),
  ) {
    words.forEach { word ->
      MnemonicWordCell(
        word = word,
        shouldShowSmallText = shouldShowSmallText,
      )
    }
  }
}
