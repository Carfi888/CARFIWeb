package com.CARFIWeb.onboarding.shared

import androidx.annotation.DrawableRes
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.material.Icon
import androidx.compose.material.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.platform.LocalClipboardManager
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.unit.dp
import com.CARFIWeb.R
import com.CARFIWeb.theme.CARFIWebTheme

enum class ActionButtonStatus {
  SUCCESS, NEUTRAL
}

/**
 * Button that calls the action when clicked
 */
@Composable
fun ActionButton(
  modifier: Modifier = Modifier,
  action: () -> Unit,
  text: String,
  status: ActionButtonStatus = ActionButtonStatus.NEUTRAL,
  @DrawableRes iconDrawable: Int? = null,
) {
  val iconColor = when (status) {
    ActionButtonStatus.SUCCESS -> CARFIWebTheme.colors.statusSuccess
    ActionButtonStatus.NEUTRAL -> CARFIWebTheme.colors.neutral2
  }
  val textColor = when (status) {
    ActionButtonStatus.SUCCESS -> CARFIWebTheme.colors.statusSuccess
    ActionButtonStatus.NEUTRAL -> CARFIWebTheme.colors.neutral1
  }

  Box(
    modifier = modifier.shadow(
      10.dp,
      spotColor = CARFIWebTheme.colors.black.copy(alpha = 0.04f),
      shape = CARFIWebTheme.shapes.small
    )
  ) {
    Row(
      verticalAlignment = Alignment.CenterVertically,
      horizontalArrangement = Arrangement.spacedBy(CARFIWebTheme.spacing.spacing4),
      modifier = Modifier
        .clip(shape = CARFIWebTheme.shapes.small)
        .border(1.dp, CARFIWebTheme.colors.surface3, CARFIWebTheme.shapes.small)
        .clickable { action() }
        .background(color = CARFIWebTheme.colors.surface1)
        .padding(
          top = CARFIWebTheme.spacing.spacing8,
          end = CARFIWebTheme.spacing.spacing16,
          bottom = CARFIWebTheme.spacing.spacing8,
          start = if (iconDrawable != null) CARFIWebTheme.spacing.spacing8 else CARFIWebTheme.spacing.spacing16
        )) {
      iconDrawable?.let {
        Icon(
          painter = painterResource(id = it),
          contentDescription = null,
          tint = iconColor,
          modifier = Modifier.size(20.dp)
        )
      }
      Text(
        text = text, color = textColor, style = CARFIWebTheme.typography.buttonLabel4
      )
    }
  }
}

@Composable
fun PasteButton(
  modifier: Modifier = Modifier,
  pasteButtonText: String,
  onPaste: (text: String) -> Unit
) {
  val clipboardManager = LocalClipboardManager.current

  fun onClick() {
    clipboardManager.getText()?.toString()?.let {
      onPaste(it)
    }
  }

  ActionButton(
    action = { onClick() },
    text = pasteButtonText,
    iconDrawable = R.drawable.CARFIWeb_icon_paste,
    modifier = modifier
  )
}
