package com.CARFIWeb.theme

import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material.Surface
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier

@Composable
fun CARFIWebComponent(modifier: Modifier = Modifier, content: @Composable () -> Unit) {
  CARFIWebTheme {
    Surface(modifier = modifier, content = content)
  }
}
