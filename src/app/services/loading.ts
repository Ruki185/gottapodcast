import { inject, Service, signal } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { GlobalLoaderComponent } from '@components/global-loader/global-loader';

@Service()
export class LoadingService {
  private readonly dialog = inject(MatDialog);
  public readonly isLoading = signal(false);

  public showLoadingSpinner(): void {
    this.isLoading.set(true);
    this.dialog.open(GlobalLoaderComponent, {
      disableClose: true,
    });
  }

  public hideLoadingSpinner(): void {
    this.isLoading.set(false);
    this.dialog.closeAll();
  }
}
