<?php

namespace App\Filament\Resources\SiteEffects;

use App\Filament\Resources\SiteEffects\Pages\ManageSiteEffects;
use App\Models\SiteEffect;
use BackedEnum;
use Filament\Actions\EditAction;
use Filament\Forms\Components\DatePicker;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Toggle;
use Filament\Resources\Resource;
use Filament\Schemas\Schema;
use Filament\Support\Icons\Heroicon;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Columns\ToggleColumn;
use Filament\Tables\Table;

/** Bật/tắt hiệu ứng theo mùa toàn site. Các chủ đề (key) do mã nguồn định nghĩa nên ở đây chỉ sửa, không thêm/xóa. */
class SiteEffectResource extends Resource
{
    protected static ?string $model = SiteEffect::class;

    protected static string|BackedEnum|null $navigationIcon = Heroicon::OutlinedSparkles;

    protected static bool $hasTitleCaseModelLabel = false;

    protected static ?string $modelLabel = 'hiệu ứng';

    protected static ?string $pluralModelLabel = 'Hiệu ứng theo mùa';

    public static function form(Schema $schema): Schema
    {
        return $schema->components([
            TextInput::make('name')->label('Tên chủ đề')->required()->maxLength(100),
            Toggle::make('enabled')->label('Đang bật'),
            DatePicker::make('starts_at')->label('Từ ngày')->helperText('Để trống = không giới hạn.'),
            DatePicker::make('ends_at')->label('Đến ngày')->afterOrEqual('starts_at'),
        ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('name')->label('Chủ đề'),
                TextColumn::make('key')->label('Mã')->badge(),
                ToggleColumn::make('enabled')->label('Đang bật'),
                TextColumn::make('starts_at')->label('Từ ngày')->date('d/m/Y')->placeholder('—'),
                TextColumn::make('ends_at')->label('Đến ngày')->date('d/m/Y')->placeholder('—'),
            ])
            ->recordActions([EditAction::make()]);
    }

    public static function canCreate(): bool
    {
        return false;
    }

    public static function getPages(): array
    {
        return ['index' => ManageSiteEffects::route('/')];
    }
}
