
package com.privatestorage

import com.facebook.react.BaseReactPackage
import com.facebook.react.bridge.NativeModule
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.module.model.ReactModuleInfo
import com.facebook.react.module.model.ReactModuleInfoProvider

class NativeApiKeyPackage : BaseReactPackage() {

    override fun getModule(
        name: String,
        reactContext: ReactApplicationContext
    ): NativeModule? {

        return when (name) {
            NativeApiKeyModule.NAME ->
                NativeApiKeyModule(reactContext)

            else -> null
        }
    }

    override fun getReactModuleInfoProvider() =
        ReactModuleInfoProvider {

            mapOf(
                NativeApiKeyModule.NAME to ReactModuleInfo(
                    name = NativeApiKeyModule.NAME,
                    className = NativeApiKeyModule::class.java.name,
                    canOverrideExistingModule = false,
                    needsEagerInit = false,
                    isCxxModule = false,
                    isTurboModule = true
                )
            )
        }
}
