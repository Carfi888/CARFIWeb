package com.CARFIWeb

import android.view.View
import com.facebook.react.ReactPackage
import com.facebook.react.bridge.NativeModule
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.uimanager.ReactShadowNode
import com.facebook.react.uimanager.ViewManager
import com.CARFIWeb.onboarding.backup.MnemonicConfirmationViewManager
import com.CARFIWeb.onboarding.backup.MnemonicDisplayViewManager
import com.CARFIWeb.onboarding.import.SeedPhraseInputViewManager
import com.CARFIWeb.onboarding.privatekeys.PrivateKeyDisplayViewManager

class CARFIWebPackage : ReactPackage {
  override fun createViewManagers(
    reactContext: ReactApplicationContext
  ): List<ViewManager<out View, out ReactShadowNode<*>>> = listOf(
    MnemonicConfirmationViewManager(),
    MnemonicDisplayViewManager(),
    SeedPhraseInputViewManager(),
    PrivateKeyDisplayViewManager()
  )

  override fun createNativeModules(
    reactContext: ReactApplicationContext
  ): List<NativeModule> = listOf(
    AndroidDeviceModule(reactContext),
    RNEthersRSModule(reactContext),
    EmbeddedWalletModule(reactContext),
    ThemeModule(reactContext),
  )
}
