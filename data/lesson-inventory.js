// 从 v3.2.0 标签的 Python 类声明提取，静态源码清单。
window.CLAASP_INVENTORY = {
  "tag": "v3.2.0",
  "commit": "071ab6389b83f1561c1fe55c2102d9abaa91a949",
  "algorithms": [
    {
      "id": "block_ciphers",
      "name": "分组密码",
      "rows": [
        {
          "name": "AESBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/aes_block_cipher.py#L25",
          "path": "claasp/ciphers/block_ciphers/aes_block_cipher.py",
          "params": "number_of_rounds: int=10, word_size: int=8, state_size: int=4"
        },
        {
          "name": "AradiBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/aradi_block_cipher.py#L30",
          "path": "claasp/ciphers/block_ciphers/aradi_block_cipher.py",
          "params": "number_of_rounds=16"
        },
        {
          "name": "AradiBlockCipherSBox",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/aradi_block_cipher_sbox.py#L30",
          "path": "claasp/ciphers/block_ciphers/aradi_block_cipher_sbox.py",
          "params": "number_of_rounds=16"
        },
        {
          "name": "AradiBlockCipherSBoxAndCompactLinearMap",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/aradi_block_cipher_sbox_and_compact_linear_map.py#L65",
          "path": "claasp/ciphers/block_ciphers/aradi_block_cipher_sbox_and_compact_linear_map.py",
          "params": "number_of_rounds=16"
        },
        {
          "name": "BaksheeshBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/baksheesh_block_cipher.py#L25",
          "path": "claasp/ciphers/block_ciphers/baksheesh_block_cipher.py",
          "params": "block_bit_size=128, key_bit_size=128, number_of_rounds=35"
        },
        {
          "name": "BalletBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/ballet_block_cipher.py#L30",
          "path": "claasp/ciphers/block_ciphers/ballet_block_cipher.py",
          "params": "block_bit_size=128, key_bit_size=128, number_of_rounds=0"
        },
        {
          "name": "BEA1BlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/bea1_block_cipher.py#L25",
          "path": "claasp/ciphers/block_ciphers/bea1_block_cipher.py",
          "params": "number_of_rounds=11"
        },
        {
          "name": "DESBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/des_block_cipher.py#L25",
          "path": "claasp/ciphers/block_ciphers/des_block_cipher.py",
          "params": "number_of_rounds=16, number_of_sboxes=8"
        },
        {
          "name": "DESExactKeyLengthBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/des_exact_key_length_block_cipher.py#L25",
          "path": "claasp/ciphers/block_ciphers/des_exact_key_length_block_cipher.py",
          "params": "number_of_rounds=16, number_of_sboxes=8"
        },
        {
          "name": "HightBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/hight_block_cipher.py#L78",
          "path": "claasp/ciphers/block_ciphers/hight_block_cipher.py",
          "params": "block_bit_size=64, key_bit_size=128, number_of_rounds=0, sub_keys_zero=False, transformations_flag=True"
        },
        {
          "name": "IdeaBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/idea_block_cipher.py#L28",
          "path": "claasp/ciphers/block_ciphers/idea_block_cipher.py",
          "params": "number_of_rounds=NUMBER_OF_ROUNDS"
        },
        {
          "name": "KalynaBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/kalyna_block_cipher.py#L22",
          "path": "claasp/ciphers/block_ciphers/kalyna_block_cipher.py",
          "params": "number_of_rounds=10"
        },
        {
          "name": "KasumiBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/kasumi_block_cipher.py#L77",
          "path": "claasp/ciphers/block_ciphers/kasumi_block_cipher.py",
          "params": "block_bit_size=64, key_bit_size=128, number_of_rounds=8"
        },
        {
          "name": "LBlockBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/lblock_block_cipher.py#L26",
          "path": "claasp/ciphers/block_ciphers/lblock_block_cipher.py",
          "params": "number_of_rounds=32"
        },
        {
          "name": "LeaBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/lea_block_cipher.py#L70",
          "path": "claasp/ciphers/block_ciphers/lea_block_cipher.py",
          "params": "block_bit_size=128, key_bit_size=192, number_of_rounds=0, reorder_input_and_output=True"
        },
        {
          "name": "LedBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/led_block_cipher.py#L43",
          "path": "claasp/ciphers/block_ciphers/led_block_cipher.py",
          "params": "key_bit_size=64, number_of_rounds=32"
        },
        {
          "name": "LowMCBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/lowmc_block_cipher.py#L47",
          "path": "claasp/ciphers/block_ciphers/lowmc_block_cipher.py",
          "params": "block_bit_size=128, key_bit_size=128, number_of_rounds=0, number_of_sboxes=0"
        },
        {
          "name": "MantisBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/mantis_block_cipher.py#L48",
          "path": "claasp/ciphers/block_ciphers/mantis_block_cipher.py",
          "params": "number_of_rounds=6"
        },
        {
          "name": "MidoriBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/midori_block_cipher.py#L183",
          "path": "claasp/ciphers/block_ciphers/midori_block_cipher.py",
          "params": "block_bit_size=64, key_bit_size=128, number_of_rounds=0"
        },
        {
          "name": "PresentBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/present_block_cipher.py#L108",
          "path": "claasp/ciphers/block_ciphers/present_block_cipher.py",
          "params": "key_bit_size=80, number_of_rounds=None"
        },
        {
          "name": "PrinceBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/prince_block_cipher.py#L94",
          "path": "claasp/ciphers/block_ciphers/prince_block_cipher.py",
          "params": "number_of_rounds=12"
        },
        {
          "name": "PrinceV2BlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/prince_v2_block_cipher.py#L93",
          "path": "claasp/ciphers/block_ciphers/prince_v2_block_cipher.py",
          "params": "number_of_rounds=12"
        },
        {
          "name": "QARMAv2BlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/qarmav2_block_cipher.py#L27",
          "path": "claasp/ciphers/block_ciphers/qarmav2_block_cipher.py",
          "params": "number_of_rounds=10, number_of_layers=1, key_bit_size=128, tweak_bit_size=128"
        },
        {
          "name": "QARMAv2MixColumnBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/qarmav2_with_mixcolumn_block_cipher.py#L27",
          "path": "claasp/ciphers/block_ciphers/qarmav2_with_mixcolumn_block_cipher.py",
          "params": "number_of_rounds=10, number_of_layers=1, key_bit_size=128, tweak_bit_size=128"
        },
        {
          "name": "RaidenBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/raiden_block_cipher.py#L54",
          "path": "claasp/ciphers/block_ciphers/raiden_block_cipher.py",
          "params": "block_bit_size=64, key_bit_size=128, number_of_rounds=0, right_shift_amount=14, left_shift_amount=9"
        },
        {
          "name": "RC5BlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/rc5_block_cipher.py#L31",
          "path": "claasp/ciphers/block_ciphers/rc5_block_cipher.py",
          "params": "number_of_rounds=16, word_size=16, key_size=64"
        },
        {
          "name": "SCARFBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/scarf_block_cipher.py#L36",
          "path": "claasp/ciphers/block_ciphers/scarf_block_cipher.py",
          "params": "number_of_rounds=8"
        },
        {
          "name": "SimeckBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/simeck_block_cipher.py#L31",
          "path": "claasp/ciphers/block_ciphers/simeck_block_cipher.py",
          "params": "block_bit_size=32, key_bit_size=64, number_of_rounds=None, rotation_amounts=(-5, -1)"
        },
        {
          "name": "SimeckSboxBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/simeck_sbox_block_cipher.py#L67",
          "path": "claasp/ciphers/block_ciphers/simeck_sbox_block_cipher.py",
          "params": "block_bit_size=32, key_bit_size=64, number_of_rounds=None, rotation_amounts=(-5, -1)"
        },
        {
          "name": "SimonBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/simon_block_cipher.py#L101",
          "path": "claasp/ciphers/block_ciphers/simon_block_cipher.py",
          "params": "block_bit_size=32, key_bit_size=64, number_of_rounds=None, rotation_amounts=[-1, -8, -2]"
        },
        {
          "name": "SimonSboxBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/simon_sbox_block_cipher.py#L80",
          "path": "claasp/ciphers/block_ciphers/simon_sbox_block_cipher.py",
          "params": "block_bit_size=32, key_bit_size=64, number_of_rounds=None, rotation_amounts=(-1, -8, -2)"
        },
        {
          "name": "SkinnyBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/skinny_block_cipher.py#L103",
          "path": "claasp/ciphers/block_ciphers/skinny_block_cipher.py",
          "params": "block_bit_size=64, key_bit_size=64, number_of_rounds=32"
        },
        {
          "name": "SkipjackBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/skipjack_block_cipher.py#L60",
          "path": "claasp/ciphers/block_ciphers/skipjack_block_cipher.py",
          "params": "number_of_rounds=32"
        },
        {
          "name": "SM4",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/sm4_block_cipher.py#L21",
          "path": "claasp/ciphers/block_ciphers/sm4_block_cipher.py",
          "params": "number_of_rounds=32, word_size=8, state_size=8"
        },
        {
          "name": "SparxBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/sparx_block_cipher.py#L184",
          "path": "claasp/ciphers/block_ciphers/sparx_block_cipher.py",
          "params": "block_bit_size=64, key_bit_size=128, number_of_rounds=0, steps=0"
        },
        {
          "name": "SpeckBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/speck_block_cipher.py#L38",
          "path": "claasp/ciphers/block_ciphers/speck_block_cipher.py",
          "params": "block_bit_size=32, key_bit_size=64, rotation_alpha=None, rotation_beta=None, number_of_rounds=0"
        },
        {
          "name": "SpeedyBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/speedy_block_cipher.py#L79",
          "path": "claasp/ciphers/block_ciphers/speedy_block_cipher.py",
          "params": "block_bit_size=192, key_bit_size=192, number_of_rounds=1, alpha=(0, 1, 5, 9, 15, 21, 26), beta=7, gamma=1"
        },
        {
          "name": "TeaBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/tea_block_cipher.py#L54",
          "path": "claasp/ciphers/block_ciphers/tea_block_cipher.py",
          "params": "block_bit_size=64, key_bit_size=128, number_of_rounds=0, right_shift_amount=5, left_shift_amount=4"
        },
        {
          "name": "ThreefishBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/threefish_block_cipher.py#L123",
          "path": "claasp/ciphers/block_ciphers/threefish_block_cipher.py",
          "params": "block_bit_size=256, key_bit_size=256, tweak_bit_size=128, number_of_rounds=0"
        },
        {
          "name": "TwineBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/twine_block_cipher.py#L33",
          "path": "claasp/ciphers/block_ciphers/twine_block_cipher.py",
          "params": "key_bit_size=80, number_of_rounds=36"
        },
        {
          "name": "TwofishBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/twofish_block_cipher.py#L28",
          "path": "claasp/ciphers/block_ciphers/twofish_block_cipher.py",
          "params": "key_length=128, number_of_rounds=16"
        },
        {
          "name": "UblockBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/ublock_block_cipher.py#L60",
          "path": "claasp/ciphers/block_ciphers/ublock_block_cipher.py",
          "params": "block_bit_size=128, key_bit_size=128, number_of_rounds=0"
        },
        {
          "name": "UblockSingleLinearLayerBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/ublock_single_linear_layer_block_cipher.py#L128",
          "path": "claasp/ciphers/block_ciphers/ublock_single_linear_layer_block_cipher.py",
          "params": "block_bit_size=128, key_bit_size=128, number_of_rounds=16"
        },
        {
          "name": "XTeaBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/block_ciphers/xtea_block_cipher.py#L54",
          "path": "claasp/ciphers/block_ciphers/xtea_block_cipher.py",
          "params": "block_bit_size=64, key_bit_size=128, number_of_rounds=0, right_shift_amount=5, left_shift_amount=4"
        }
      ]
    },
    {
      "id": "stream_ciphers",
      "name": "流密码",
      "rows": [
        {
          "name": "A51StreamCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/stream_ciphers/a5_1_stream_cipher.py#L46",
          "path": "claasp/ciphers/stream_ciphers/a5_1_stream_cipher.py",
          "params": "key_bit_size=64, frame_bit_size=22, number_of_normal_clocks_at_initialization=100, number_of_rounds=228"
        },
        {
          "name": "A52StreamCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/stream_ciphers/a5_2_stream_cipher.py#L50",
          "path": "claasp/ciphers/stream_ciphers/a5_2_stream_cipher.py",
          "params": "key_bit_size=64, frame_bit_size=22, number_of_normal_clocks_at_initialization=100, number_of_rounds=228"
        },
        {
          "name": "BiviumStreamCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/stream_ciphers/bivium_stream_cipher.py#L41",
          "path": "claasp/ciphers/stream_ciphers/bivium_stream_cipher.py",
          "params": "iv_bit_size=80, key_bit_size=80, state_bit_size=177, number_of_initialization_clocks=4 * 177, keystream_bit_len=2 ** 8"
        },
        {
          "name": "BluetoothStreamCipherE0",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/stream_ciphers/bluetooth_stream_cipher_e0.py#L38",
          "path": "claasp/ciphers/stream_ciphers/bluetooth_stream_cipher_e0.py",
          "params": "key_bit_size=128, lfsr_state_bit_size=128, fsm_bit_size=4, keystream_bit_len=125"
        },
        {
          "name": "ChachaStreamCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/stream_ciphers/chacha_stream_cipher.py#L50",
          "path": "claasp/ciphers/stream_ciphers/chacha_stream_cipher.py",
          "params": "block_bit_size=512, key_bit_size=256, number_of_rounds=20, block_count=1, chacha_constants=129519094746312487908866675886161683828, round_mode=ROUND_MODE_SINGLE"
        },
        {
          "name": "Snow3GStreamCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/stream_ciphers/snow3g_stream_cipher.py#L80",
          "path": "claasp/ciphers/stream_ciphers/snow3g_stream_cipher.py",
          "params": "iv_bit_size=128, key_bit_size=128, number_of_initialization_clocks=32, keystream_word_size=2"
        },
        {
          "name": "TriviumStreamCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/stream_ciphers/trivium_stream_cipher.py#L42",
          "path": "claasp/ciphers/stream_ciphers/trivium_stream_cipher.py",
          "params": "iv_bit_size=80, key_bit_size=80, state_bit_size=288, number_of_initialization_clocks=1152, keystream_bit_len=512"
        },
        {
          "name": "ZucStreamCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/stream_ciphers/zuc_stream_cipher.py#L63",
          "path": "claasp/ciphers/stream_ciphers/zuc_stream_cipher.py",
          "params": "iv_bit_size=128, key_bit_size=128, number_of_initialization_clocks=32, len_keystream_word=2"
        }
      ]
    },
    {
      "id": "hash_functions",
      "name": "哈希函数",
      "rows": [
        {
          "name": "Blake2HashFunction",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/hash_functions/blake2_hash_function.py#L140",
          "path": "claasp/ciphers/hash_functions/blake2_hash_function.py",
          "params": "block_bit_size=1024, state_bit_size=1024, number_of_rounds=0, word_size=64, permutations=None, rot_amounts=None"
        },
        {
          "name": "BlakeHashFunction",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/hash_functions/blake_hash_function.py#L161",
          "path": "claasp/ciphers/hash_functions/blake_hash_function.py",
          "params": "block_bit_size=512, state_bit_size=512, number_of_rounds=0, word_size=32, permutations=None, rot_amounts=None, constants=None"
        },
        {
          "name": "MD5HashFunction",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/hash_functions/md5_hash_function.py#L36",
          "path": "claasp/ciphers/hash_functions/md5_hash_function.py",
          "params": "word_size=32, number_of_rounds=64"
        },
        {
          "name": "SHA1HashFunction",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/hash_functions/sha1_hash_function.py#L36",
          "path": "claasp/ciphers/hash_functions/sha1_hash_function.py",
          "params": "word_size=32, number_of_rounds=80"
        },
        {
          "name": "SHA2HashFunction",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/hash_functions/sha2_hash_function.py#L42",
          "path": "claasp/ciphers/hash_functions/sha2_hash_function.py",
          "params": "output_bit_size=256, number_of_rounds=64"
        },
        {
          "name": "WhirlpoolHashFunction",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/hash_functions/whirlpool_hash_function.py#L25",
          "path": "claasp/ciphers/hash_functions/whirlpool_hash_function.py",
          "params": "number_of_rounds=10, word_size=8, state_size=8"
        }
      ]
    },
    {
      "id": "permutations",
      "name": "密码置换",
      "rows": [
        {
          "name": "AsconPermutation",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/permutations/ascon_permutation.py#L31",
          "path": "claasp/ciphers/permutations/ascon_permutation.py",
          "params": "number_of_rounds=12"
        },
        {
          "name": "AsconSboxSigmaNoMatrixPermutation",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/permutations/ascon_sbox_sigma_no_matrix_permutation.py#L37",
          "path": "claasp/ciphers/permutations/ascon_sbox_sigma_no_matrix_permutation.py",
          "params": "number_of_rounds=12"
        },
        {
          "name": "AsconSboxSigmaPermutation",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/permutations/ascon_sbox_sigma_permutation.py#L37",
          "path": "claasp/ciphers/permutations/ascon_sbox_sigma_permutation.py",
          "params": "number_of_rounds=12"
        },
        {
          "name": "ChachaPermutation",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/permutations/chacha_permutation.py#L32",
          "path": "claasp/ciphers/permutations/chacha_permutation.py",
          "params": "number_of_rounds=0, state_of_components=None, cipher_family='chacha_permutation', cipher_type=PERMUTATION, inputs=None, cipher_inputs_bit_size=None, rotations=[8, 7, 16, 12], word_size=32, start_round=('odd', 'top'), round_mode=ROUND_MODE_SINGLE"
        },
        {
          "name": "GastonPermutation",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/permutations/gaston_permutation.py#L60",
          "path": "claasp/ciphers/permutations/gaston_permutation.py",
          "params": "number_of_rounds=12"
        },
        {
          "name": "GastonSboxPermutation",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/permutations/gaston_sbox_permutation.py#L66",
          "path": "claasp/ciphers/permutations/gaston_sbox_permutation.py",
          "params": "number_of_rounds=12"
        },
        {
          "name": "GastonSboxThetaPermutation",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/permutations/gaston_sbox_theta_permutation.py#L51",
          "path": "claasp/ciphers/permutations/gaston_sbox_theta_permutation.py",
          "params": "number_of_rounds=12"
        },
        {
          "name": "GiftPermutation",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/permutations/gift_permutation.py#L62",
          "path": "claasp/ciphers/permutations/gift_permutation.py",
          "params": "number_of_rounds=40"
        },
        {
          "name": "GiftSboxPermutation",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/permutations/gift_sbox_permutation.py#L64",
          "path": "claasp/ciphers/permutations/gift_sbox_permutation.py",
          "params": "number_of_rounds=40"
        },
        {
          "name": "GimliPermutation",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/permutations/gimli_permutation.py#L52",
          "path": "claasp/ciphers/permutations/gimli_permutation.py",
          "params": "number_of_rounds=24, word_size=32"
        },
        {
          "name": "GimliSboxPermutation",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/permutations/gimli_sbox_permutation.py#L55",
          "path": "claasp/ciphers/permutations/gimli_sbox_permutation.py",
          "params": "number_of_rounds=24, word_size=32"
        },
        {
          "name": "GrainCorePermutation",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/permutations/grain_core_permutation.py#L42",
          "path": "claasp/ciphers/permutations/grain_core_permutation.py",
          "params": "number_of_rounds=None"
        },
        {
          "name": "KeccakInvertiblePermutation",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/permutations/keccak_invertible_permutation.py#L76",
          "path": "claasp/ciphers/permutations/keccak_invertible_permutation.py",
          "params": "number_of_rounds=24, word_size=64"
        },
        {
          "name": "KeccakPermutation",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/permutations/keccak_permutation.py#L67",
          "path": "claasp/ciphers/permutations/keccak_permutation.py",
          "params": "number_of_rounds=24, word_size=64"
        },
        {
          "name": "KeccakSboxPermutation",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/permutations/keccak_sbox_permutation.py#L76",
          "path": "claasp/ciphers/permutations/keccak_sbox_permutation.py",
          "params": "number_of_rounds=24, word_size=64"
        },
        {
          "name": "PhotonPermutation",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/permutations/photon_permutation.py#L43",
          "path": "claasp/ciphers/permutations/photon_permutation.py",
          "params": "t=256, number_of_rounds=12"
        },
        {
          "name": "SalsaPermutation",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/permutations/salsa_permutation.py#L28",
          "path": "claasp/ciphers/permutations/salsa_permutation.py",
          "params": "number_of_rounds=0, state_of_components=None, cipher_family='salsa_permutation', cipher_type=PERMUTATION, inputs=None, cipher_inputs_bit_size=None, rotations=[13, 18, 7, 9], word_size=32, start_round=('odd', 'top')"
        },
        {
          "name": "SparklePermutation",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/permutations/sparkle_permutation.py#L39",
          "path": "claasp/ciphers/permutations/sparkle_permutation.py",
          "params": "number_of_blocks=4, number_of_steps=7"
        },
        {
          "name": "SpongentPiFSRPermutation",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/permutations/spongent_pi_fsr_permutation.py#L73",
          "path": "claasp/ciphers/permutations/spongent_pi_fsr_permutation.py",
          "params": "state_bit_size=160, number_of_rounds=80"
        },
        {
          "name": "SpongentPiPermutation",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/permutations/spongent_pi_permutation.py#L73",
          "path": "claasp/ciphers/permutations/spongent_pi_permutation.py",
          "params": "state_bit_size=160, number_of_rounds=80"
        },
        {
          "name": "SpongentPiPrecomputationPermutation",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/permutations/spongent_pi_precomputation_permutation.py#L100",
          "path": "claasp/ciphers/permutations/spongent_pi_precomputation_permutation.py",
          "params": "state_bit_size=160, number_of_rounds=80"
        },
        {
          "name": "TinyJambuFSRWordBasedPermutation",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/permutations/tinyjambu_fsr_32bits_word_permutation.py#L33",
          "path": "claasp/ciphers/permutations/tinyjambu_fsr_32bits_word_permutation.py",
          "params": "key_bit_size=128, number_of_rounds=640"
        },
        {
          "name": "TinyJambuPermutation",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/permutations/tinyjambu_permutation.py#L30",
          "path": "claasp/ciphers/permutations/tinyjambu_permutation.py",
          "params": "key_bit_size=128, number_of_rounds=640"
        },
        {
          "name": "TinyJambuWordBasedPermutation",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/permutations/tinyjambu_32bits_word_permutation.py#L31",
          "path": "claasp/ciphers/permutations/tinyjambu_32bits_word_permutation.py",
          "params": "key_bit_size=128, number_of_rounds=640"
        },
        {
          "name": "XoodooInvertiblePermutation",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/permutations/xoodoo_invertible_permutation.py#L66",
          "path": "claasp/ciphers/permutations/xoodoo_invertible_permutation.py",
          "params": "number_of_rounds=12"
        },
        {
          "name": "XoodooPermutation",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/permutations/xoodoo_permutation.py#L59",
          "path": "claasp/ciphers/permutations/xoodoo_permutation.py",
          "params": "number_of_rounds=3"
        },
        {
          "name": "XoodooSboxPermutation",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/permutations/xoodoo_sbox_permutation.py#L67",
          "path": "claasp/ciphers/permutations/xoodoo_sbox_permutation.py",
          "params": "number_of_rounds=12"
        }
      ]
    },
    {
      "id": "toys",
      "name": "教学密码",
      "rows": [
        {
          "name": "ConstantBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/toys/constant_block_cipher.py#L28",
          "path": "claasp/ciphers/toys/constant_block_cipher.py",
          "params": "block_bit_size=3, number_of_rounds=3"
        },
        {
          "name": "FancyBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/toys/fancy_block_cipher.py#L25",
          "path": "claasp/ciphers/toys/fancy_block_cipher.py",
          "params": "block_bit_size=24, key_bit_size=24, number_of_rounds=20"
        },
        {
          "name": "IdentityBlockCipher",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/toys/identity_block_cipher.py#L25",
          "path": "claasp/ciphers/toys/identity_block_cipher.py",
          "params": "block_bit_size=32, key_bit_size=32, number_of_rounds=1"
        },
        {
          "name": "ToyCipherFour",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/toys/toy_cipherfour.py#L24",
          "path": "claasp/ciphers/toys/toy_cipherfour.py",
          "params": "block_bit_size=16, key_bit_size=16, rotation_layer=1, sbox=None, permutations=None, number_of_rounds=5"
        },
        {
          "name": "ToyFeistel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/toys/toyfeistel.py#L25",
          "path": "claasp/ciphers/toys/toyfeistel.py",
          "params": "block_bit_size=8, key_bit_size=8, sbox=[14, 9, 15, 0, 13, 4, 10, 11, 1, 2, 8, 3, 7, 6, 12, 5], number_of_rounds=5"
        },
        {
          "name": "ToySPN1",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/toys/toyspn1.py#L25",
          "path": "claasp/ciphers/toys/toyspn1.py",
          "params": "block_bit_size=6, key_bit_size=6, rotation_layer=1, sbox=[0, 5, 3, 2, 6, 1, 4, 7], number_of_rounds=2"
        },
        {
          "name": "ToySPN2",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/ciphers/toys/toyspn2.py#L25",
          "path": "claasp/ciphers/toys/toyspn2.py",
          "params": "block_bit_size=6, key_bit_size=6, rotation_layer=1, round_key_rotation=1, sbox=[0, 5, 3, 2, 6, 1, 4, 7], number_of_rounds=2"
        }
      ]
    }
  ],
  "models": [
    {
      "id": "sat",
      "name": "SAT / CMS",
      "rows": [
        {
          "name": "CmsSatCipherModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/sat/cms_models/cms_cipher_model.py#L58",
          "path": "claasp/cipher_modules/models/sat/cms_models/cms_cipher_model.py",
          "params": "cipher, counter='sequential', compact=False"
        },
        {
          "name": "CmsSatDeterministicTruncatedXorDifferentialModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/sat/cms_models/cms_bitwise_deterministic_truncated_xor_differential_model.py#L50",
          "path": "claasp/cipher_modules/models/sat/cms_models/cms_bitwise_deterministic_truncated_xor_differential_model.py",
          "params": "cipher, counter='sequential', compact=False"
        },
        {
          "name": "CmsSatXorDifferentialModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/sat/cms_models/cms_xor_differential_model.py#L58",
          "path": "claasp/cipher_modules/models/sat/cms_models/cms_xor_differential_model.py",
          "params": "cipher, counter='sequential', compact=False"
        },
        {
          "name": "CmsSatXorLinearModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/sat/cms_models/cms_xor_linear_model.py#L50",
          "path": "claasp/cipher_modules/models/sat/cms_models/cms_xor_linear_model.py",
          "params": "cipher, counter='sequential', compact=False"
        },
        {
          "name": "SatBitwiseDeterministicTruncatedXorDifferentialModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/sat/sat_models/sat_bitwise_deterministic_truncated_xor_differential_model.py#L38",
          "path": "claasp/cipher_modules/models/sat/sat_models/sat_bitwise_deterministic_truncated_xor_differential_model.py",
          "params": "cipher, counter='sequential', compact=False"
        },
        {
          "name": "SatBitwiseImpossibleXorDifferentialModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/sat/sat_models/sat_bitwise_impossible_xor_differential_model.py#L30",
          "path": "claasp/cipher_modules/models/sat/sat_models/sat_bitwise_impossible_xor_differential_model.py",
          "params": "cipher, compact=False"
        },
        {
          "name": "SatCipherModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/sat/sat_models/sat_cipher_model.py#L35",
          "path": "claasp/cipher_modules/models/sat/sat_models/sat_cipher_model.py",
          "params": "cipher, counter='sequential', compact=False"
        },
        {
          "name": "SatDifferentialLinearModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/sat/sat_models/sat_differential_linear_model.py#L39",
          "path": "claasp/cipher_modules/models/sat/sat_models/sat_differential_linear_model.py",
          "params": "cipher, list_of_components, middle_part_model='sat_bitwise_deterministic_truncated_xor_differential_constraints'"
        },
        {
          "name": "SatModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/sat/sat_model.py#L79",
          "path": "claasp/cipher_modules/models/sat/sat_model.py",
          "params": "cipher, counter='sequential', compact=False"
        },
        {
          "name": "SatProbabilisticXorTruncatedDifferentialModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/sat/sat_models/sat_probabilistic_xor_truncated_differential_model.py#L33",
          "path": "claasp/cipher_modules/models/sat/sat_models/sat_probabilistic_xor_truncated_differential_model.py",
          "params": "cipher, dict_of_components"
        },
        {
          "name": "SatSemiDeterministicTruncatedXorDifferentialModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/sat/sat_models/sat_semi_deterministic_truncated_xor_differential_model.py#L69",
          "path": "claasp/cipher_modules/models/sat/sat_models/sat_semi_deterministic_truncated_xor_differential_model.py",
          "params": "cipher, counter='sequential', compact=False"
        },
        {
          "name": "SatTruncatedXorDifferentialModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/sat/sat_models/sat_truncated_xor_differential_model.py#L21",
          "path": "claasp/cipher_modules/models/sat/sat_models/sat_truncated_xor_differential_model.py",
          "params": "cipher, counter='sequential', compact=False"
        },
        {
          "name": "SatXorDifferentialModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/sat/sat_models/sat_xor_differential_model.py#L37",
          "path": "claasp/cipher_modules/models/sat/sat_models/sat_xor_differential_model.py",
          "params": "cipher, counter='sequential', compact=False"
        },
        {
          "name": "SatXorLinearModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/sat/sat_models/sat_xor_linear_model.py#L42",
          "path": "claasp/cipher_modules/models/sat/sat_models/sat_xor_linear_model.py",
          "params": "cipher, counter='sequential', compact=False"
        },
        {
          "name": "SharedDifferencePairedInputDifferentialLinearModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/sat/sat_models/sat_shared_difference_paired_input_differential_linear_model.py#L32",
          "path": "claasp/cipher_modules/models/sat/sat_models/sat_shared_difference_paired_input_differential_linear_model.py",
          "params": "cipher, dict_of_components"
        },
        {
          "name": "SharedDifferencePairedInputDifferentialModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/sat/sat_models/sat_shared_difference_paired_input_differential_model.py#L41",
          "path": "claasp/cipher_modules/models/sat/sat_models/sat_shared_difference_paired_input_differential_model.py",
          "params": "cipher"
        }
      ]
    },
    {
      "id": "smt",
      "name": "SMT",
      "rows": [
        {
          "name": "SmtCipherModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/smt/smt_models/smt_cipher_model.py#L37",
          "path": "claasp/cipher_modules/models/smt/smt_models/smt_cipher_model.py",
          "params": "cipher, counter='sequential'"
        },
        {
          "name": "SmtDeterministicTruncatedXorDifferentialModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/smt/smt_models/smt_deterministic_truncated_xor_differential_model.py#L22",
          "path": "claasp/cipher_modules/models/smt/smt_models/smt_deterministic_truncated_xor_differential_model.py",
          "params": "cipher, counter='sequential'"
        },
        {
          "name": "SmtModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/smt/smt_model.py#L86",
          "path": "claasp/cipher_modules/models/smt/smt_model.py",
          "params": "cipher, counter='sequential'"
        },
        {
          "name": "SmtXorDifferentialModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/smt/smt_models/smt_xor_differential_model.py#L36",
          "path": "claasp/cipher_modules/models/smt/smt_models/smt_xor_differential_model.py",
          "params": "cipher, counter='sequential'"
        },
        {
          "name": "SmtXorLinearModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/smt/smt_models/smt_xor_linear_model.py#L42",
          "path": "claasp/cipher_modules/models/smt/smt_models/smt_xor_linear_model.py",
          "params": "cipher, counter='sequential'"
        }
      ]
    },
    {
      "id": "milp",
      "name": "MILP",
      "rows": [
        {
          "name": "MilpBitwiseDeterministicTruncatedXorDifferentialModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/milp/milp_models/milp_bitwise_deterministic_truncated_xor_differential_model.py#L42",
          "path": "claasp/cipher_modules/models/milp/milp_models/milp_bitwise_deterministic_truncated_xor_differential_model.py",
          "params": "cipher, n_window_heuristic=None, verbose=False"
        },
        {
          "name": "MilpBitwiseImpossibleXorDifferentialModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/milp/milp_models/milp_bitwise_impossible_xor_differential_model.py#L35",
          "path": "claasp/cipher_modules/models/milp/milp_models/milp_bitwise_impossible_xor_differential_model.py",
          "params": "cipher, n_window_heuristic=None, verbose=False"
        },
        {
          "name": "MilpCipherModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/milp/milp_models/milp_cipher_model.py#L23",
          "path": "claasp/cipher_modules/models/milp/milp_models/milp_cipher_model.py",
          "params": "cipher, n_window_heuristic=None"
        },
        {
          "name": "MilpModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/milp/milp_model.py#L140",
          "path": "claasp/cipher_modules/models/milp/milp_model.py",
          "params": "cipher, n_window_heuristic=None, verbose=False"
        },
        {
          "name": "MilpWordwiseDeterministicTruncatedXorDifferentialModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/milp/milp_models/milp_wordwise_deterministic_truncated_xor_differential_model.py#L50",
          "path": "claasp/cipher_modules/models/milp/milp_models/milp_wordwise_deterministic_truncated_xor_differential_model.py",
          "params": "cipher, n_window_heuristic=None, verbose=False"
        },
        {
          "name": "MilpWordwiseImpossibleXorDifferentialModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/milp/milp_models/milp_wordwise_impossible_xor_differential_model.py#L35",
          "path": "claasp/cipher_modules/models/milp/milp_models/milp_wordwise_impossible_xor_differential_model.py",
          "params": "cipher, n_window_heuristic=None, verbose=False"
        },
        {
          "name": "MilpXorDifferentialModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/milp/milp_models/milp_xor_differential_model.py#L56",
          "path": "claasp/cipher_modules/models/milp/milp_models/milp_xor_differential_model.py",
          "params": "cipher, n_window_heuristic=None, verbose=False"
        },
        {
          "name": "MilpXorLinearModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/milp/milp_models/milp_xor_linear_model.py#L64",
          "path": "claasp/cipher_modules/models/milp/milp_models/milp_xor_linear_model.py",
          "params": "cipher, n_window_heuristic=None, verbose=False"
        }
      ]
    },
    {
      "id": "cp",
      "name": "CP / MiniZinc",
      "rows": [
        {
          "name": "MznBoomerangModelARXOptimized",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/cp/mzn_models/mzn_boomerang_model_arx_optimized.py#L28",
          "path": "claasp/cipher_modules/models/cp/mzn_models/mzn_boomerang_model_arx_optimized.py",
          "params": "cipher, top_end_ids, bottom_start_ids, middle_ids, window_size_list=None, sat_or_milp='sat'"
        },
        {
          "name": "MznCipherModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/cp/mzn_models/mzn_cipher_model.py#L33",
          "path": "claasp/cipher_modules/models/cp/mzn_models/mzn_cipher_model.py",
          "params": "cipher"
        },
        {
          "name": "MznCipherModelARXOptimized",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/cp/mzn_models/mzn_cipher_model_arx_optimized.py#L23",
          "path": "claasp/cipher_modules/models/cp/mzn_models/mzn_cipher_model_arx_optimized.py",
          "params": "cipher, sat_or_milp='sat'"
        },
        {
          "name": "MznDeterministicTruncatedXorDifferentialModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/cp/mzn_models/mzn_deterministic_truncated_xor_differential_model.py#L33",
          "path": "claasp/cipher_modules/models/cp/mzn_models/mzn_deterministic_truncated_xor_differential_model.py",
          "params": "cipher"
        },
        {
          "name": "MznDeterministicTruncatedXorDifferentialModelARXOptimized",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/cp/mzn_models/mzn_deterministic_truncated_xor_differential_model_arx_optimized.py#L23",
          "path": "claasp/cipher_modules/models/cp/mzn_models/mzn_deterministic_truncated_xor_differential_model_arx_optimized.py",
          "params": "cipher, sat_or_milp='sat'"
        },
        {
          "name": "MznHybridImpossibleXorDifferentialModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/cp/mzn_models/mzn_hybrid_impossible_xor_differential_model.py#L64",
          "path": "claasp/cipher_modules/models/cp/mzn_models/mzn_hybrid_impossible_xor_differential_model.py",
          "params": "cipher"
        },
        {
          "name": "MznImpossibleXorDifferentialModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/cp/mzn_models/mzn_impossible_xor_differential_model.py#L40",
          "path": "claasp/cipher_modules/models/cp/mzn_models/mzn_impossible_xor_differential_model.py",
          "params": "cipher"
        },
        {
          "name": "MznModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/cp/mzn_model.py#L40",
          "path": "claasp/cipher_modules/models/cp/mzn_model.py",
          "params": "cipher, sat_or_milp='sat'"
        },
        {
          "name": "MznWordwiseDeterministicTruncatedXorDifferentialModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/cp/mzn_models/mzn_wordwise_deterministic_truncated_xor_differential_model.py#L29",
          "path": "claasp/cipher_modules/models/cp/mzn_models/mzn_wordwise_deterministic_truncated_xor_differential_model.py",
          "params": "cipher"
        },
        {
          "name": "MznXorDifferentialFixingNumberOfActiveSboxesModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/cp/mzn_models/mzn_xor_differential_trail_search_fixing_number_of_active_sboxes_model.py#L37",
          "path": "claasp/cipher_modules/models/cp/mzn_models/mzn_xor_differential_trail_search_fixing_number_of_active_sboxes_model.py",
          "params": "cipher"
        },
        {
          "name": "MznXorDifferentialModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/cp/mzn_models/mzn_xor_differential_model.py#L104",
          "path": "claasp/cipher_modules/models/cp/mzn_models/mzn_xor_differential_model.py",
          "params": "cipher"
        },
        {
          "name": "MznXorDifferentialModelARXOptimized",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/cp/mzn_models/mzn_xor_differential_model_arx_optimized.py#L25",
          "path": "claasp/cipher_modules/models/cp/mzn_models/mzn_xor_differential_model_arx_optimized.py",
          "params": "cipher, window_size_list=None, probability_weight_per_round=None, sat_or_milp='sat', include_word_operations_mzn_file=True"
        },
        {
          "name": "MznXorDifferentialNumberOfActiveSboxesModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/cp/mzn_models/mzn_xor_differential_number_of_active_sboxes_model.py#L57",
          "path": "claasp/cipher_modules/models/cp/mzn_models/mzn_xor_differential_number_of_active_sboxes_model.py",
          "params": "cipher"
        },
        {
          "name": "MznXorLinearModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/cp/mzn_models/mzn_xor_linear_model.py#L40",
          "path": "claasp/cipher_modules/models/cp/mzn_models/mzn_xor_linear_model.py",
          "params": "cipher"
        }
      ]
    },
    {
      "id": "algebraic",
      "name": "代数模型",
      "rows": [
        {
          "name": "AlgebraicModel",
          "url": "https://github.com/Crypto-TII/claasp/blob/v3.2.0/claasp/cipher_modules/models/algebraic/algebraic_model.py#L23",
          "path": "claasp/cipher_modules/models/algebraic/algebraic_model.py",
          "params": "cipher"
        }
      ]
    }
  ]
};
